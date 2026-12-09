import axios from "axios";

const API_URL = "http://localhost:3000/orders";
const PRODUCT_API = "http://localhost:3000/shoes";

export const updateOrderStatus = async (orderId, status) => {
  // 1. Get existing order
  const orderResponse = await axios.get(`${API_URL}/${orderId}`);
  const order = orderResponse.data;

  const previousStatus = order.status?.toLowerCase();
  const newStatus = status.toLowerCase();

  // 2. Check whether stock was already deducted
  const wasStockDeducted = ["shipped", "delivered"].includes(
    previousStatus
  );

  const shouldDeductStock = 
    ["shipped", "delivered"].includes(newStatus) &&
    !wasStockDeducted;

  const shouldRestoreStock =
    !["shipped", "delivered"].includes(newStatus) &&
    wasStockDeducted;

  // 3. Deduct or restore stock
  if (shouldDeductStock || shouldRestoreStock) {
    for (const item of order.items) {
      const productResponse = await axios.get(
        `${PRODUCT_API}/${item.id}`
      );

      const product = productResponse.data;

      const currentQuantity = Number(product.quantity);
      const purchasedQuantity = Number(item.quantity);

      const updatedQuantity = shouldDeductStock
        ? currentQuantity - purchasedQuantity
        : currentQuantity + purchasedQuantity;

      await axios.patch(`${PRODUCT_API}/${item.id}`, {
        quantity: updatedQuantity,
      });
    }
  }

  // 4. Update order status
  const response = await axios.patch(`${API_URL}/${orderId}`, {
    status: newStatus,
  });

  return response.data;
};