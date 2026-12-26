
import axios from "axios";

const API = axios.create({
    baseURL: "https://capstoneprojectpart1.onrender.com"
});

export const registerUser = (data) =>
    API.post("/register", data);

export const loginUser = (data) =>
    API.post("/login", data);

export const getMedicines = () =>
    API.get("/medicines");

export const addMedicine = (data) =>
    API.post("/medicines", data);

export const updateMedicine = (id, data) =>
    API.put(`/medicines/${id}`, data);

export const deleteMedicine = (id) =>
    API.delete(`/medicines/${id}`);

export const markMedicineTaken = (id) =>
    API.patch(`/medicines/${id}/taken`);
