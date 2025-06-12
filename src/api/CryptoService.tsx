import axios from 'axios';
import { API_URL } from '@env';

export const getCryptodata = async () => {
    try {
        const response = await axios.get(API_URL)
        const data = response.data;
        return data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}