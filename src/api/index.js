import axios from "axios";

const API_URL = "http://192.168.1.3:3000"; // Node server

export const fetchTherapists = () => axios.get(`${API_URL}/therapists`);
export const createBooking = (data) => axios.post(`${API_URL}/booking`, data);
