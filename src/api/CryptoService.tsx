import axios from 'axios';
import moment from 'moment';
// import { API_URL } from '@env';

const formatSparkline =(numbers) => {
    const sevenDaysAgo = moment().subtract(7,'days').unix();
    let formattedSparkline= numbers.map((item, index) => {
        return {
            x: sevenDaysAgo+ (index+1) * 3600,
            y: item,
        }
    })
    return formattedSparkline; 
}

const formatMarketData = (data) => {
    let formattedData = [];
    
    data.forEach(item => {
        const formmatedSparkline = formatSparkline(item.sparkline_in_7d.price)

        const formattedItem = {
            ... item,
            sparkline_in_7d: {
                price: formmatedSparkline
            }
        }
        formattedData.push(formattedItem);
    })
    return formattedData;
}

export const getCryptodata = async () => {
    try {
        const response = await axios.get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&sparkline=true")
        const data = response.data;
        
        const formattedResponse = formatMarketData(data);
        return formattedResponse;
    } catch (error) {
        console.log(error);
        throw error;
    }
}