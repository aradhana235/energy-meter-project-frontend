import axios from "axios";

const API = "http://localhost:8080/api";

export const getDevices = () => {
  return axios.get(`${API}/devices`);
};