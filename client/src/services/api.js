import axios from "axios";

const API = axios.create({
  baseURL: "https://bellcorpstudio-emmnt-api.onrender.com",
});

export default API;
