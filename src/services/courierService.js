import api from "./axios"


export const getCouriers = () => api.get("/couriers")

export const createCourier = (courier) => api.post("/couriers",courier)

export const updateCourier = (id,courier) => api.put(`/couriers/${id}`,courier) 

export const deleteCourier = (id) => api.delete(`/couriers/${id}`)