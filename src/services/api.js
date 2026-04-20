import axios from "axios";

export const fetchExchangeRates = async () => {
  const response = await axios.get("https://api.exchangerate-api.com/v4/latest/INR");
  return response.data;
};