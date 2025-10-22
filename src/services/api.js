import axios from "axios";

const API_BASE = "/api";

export const getProducts = () => axios.get(`${API_BASE}/Products`);
export const createProduct = (data) => axios.post(`${API_BASE}/Products`, data);

 export const createSale = (data) => axios.post(`${API_BASE}/Sales`, data);

