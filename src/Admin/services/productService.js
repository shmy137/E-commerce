import axios from "axios";

const API_URL = "http://localhost:3000/shoes";

export async function getProducts(){
    const response = await axios.get(API_URL);
    return response.data;
}
export async function  updateProducts({id,updatedData}) {
    const response = await axios.patch(`${API_URL}/${id}`,
        updatedData
    )
    return response.data
}