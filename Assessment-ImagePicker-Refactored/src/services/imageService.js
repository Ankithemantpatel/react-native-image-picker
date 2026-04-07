
import axios from 'axios';

const BASE_URL = 'https://mock-api.example.com';

export const uploadImage = async (imageData) => {
  try {
    const response = await axios.post(`${BASE_URL}/upload`, imageData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const fetchImages = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/images`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
