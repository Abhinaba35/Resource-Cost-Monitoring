import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const apiClient = axios.create({
  baseURL: API_BASE_URL
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authApi = {
  async login(email, password) {
    const form = new URLSearchParams();
    form.append("username", email);
    form.append("password", password);
    const { data } = await apiClient.post("/auth/login", form, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" }
    });
    return data;
  },
  async register(payload) {
    const { data } = await apiClient.post("/auth/register", payload);
    return data;
  },
  async profile() {
    const { data } = await apiClient.get("/auth/profile");
    return data;
  }
};

export const resourceApi = {
  async list(page = 1, pageSize = 20) {
    const { data } = await apiClient.get("/resources", {
      params: { page, page_size: pageSize }
    });
    return data;
  },
  async create(payload) {
    const { data } = await apiClient.post("/resources", payload);
    return data;
  },
  async remove(id) {
    await apiClient.delete(`/resources/${id}`);
  }
};

export const costApi = {
  async create(payload) {
    const { data } = await apiClient.post("/cost-record", payload);
    return data;
  },
  async list(page = 1, pageSize = 20) {
    const { data } = await apiClient.get("/cost-records", {
      params: { page, page_size: pageSize }
    });
    return data;
  }
};

export const analyticsApi = {
  async monthlyCost() {
    const { data } = await apiClient.get("/analytics/monthly-cost");
    return data;
  },
  async departmentSpending() {
    const { data } = await apiClient.get("/analytics/department-spending");
    return data;
  },
  async topExpensiveResources(limit = 5) {
    const { data } = await apiClient.get("/analytics/top-expensive-resources", {
      params: { limit }
    });
    return data;
  }
};

export const alertApi = {
  async list(page = 1, pageSize = 20) {
    const { data } = await apiClient.get("/alerts", {
      params: { page, page_size: pageSize }
    });
    return data;
  }
};

