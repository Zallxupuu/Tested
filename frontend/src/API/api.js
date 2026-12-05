import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:8000/api/",
    headers :{
        Accept : "application/json",
        "Content-Type": "application/json"
    }
})

api.interceptors.request.use((config)=> {
    const token = localStorage.getItem('token');

    if(token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config;
})

export const aspirationapi = {
    create: (data) => api.post("/aspiration", data),
    getAll: () => api.get("/aspiration"),
    getMy: () => api.get("/aspiration/my"),
    updateStatus: (id,data) => api.put(`/aspiration/status/${id}`, data),
    delete: (id) => api.delete(`/aspiration/${id}`)
};

export const categoryapi = {
    getAll: () => api.get("/category"),
};
