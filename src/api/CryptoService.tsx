import axios from 'axios';
import moment from 'moment';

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
    const apiUrl = process.env.EXPO_PUBLIC_API_URL;
    try {
        const response = await axios.get(apiUrl)
        const data = response.data;
        
        const formattedResponse = formatMarketData(data);
        return formattedResponse;
    } catch (error) {
        console.log(error);
        throw error;
    }
}