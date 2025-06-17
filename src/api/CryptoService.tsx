import axios from 'axios';
// import { API_URL } from '@env';

export const getCryptodata = async () => {
    try {
        const response = await axios.get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd")
        const data = response.data;
        return data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}