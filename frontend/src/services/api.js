import axios from "axios";

const API = axios.create({
  baseURL: "http://13.234.111.121:5000/api",
});

export default API;
