import axios from "axios";

const API = "https://two310991698-chitkara-fullstack.onrender.com/";

export const analyzeHierarchy = async (data) => {
  const response = await axios.post(
    `${API}/bfhl`,
    data
  );

  return response.data;
};
