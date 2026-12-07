import axios from "axios";

const USER_API = "http://localhost:3000/users";

export async function updateCustomerBlockStatus({ id, isBlocked }) {
  const response = await axios.patch(`${USER_API}/${id}`, { isBlocked });
  return response.data;
}
