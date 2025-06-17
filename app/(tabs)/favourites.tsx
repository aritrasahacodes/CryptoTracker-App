import { View, Text, FlatList } from 'react-native';
import tw from 'tailwind-react-native-classnames';
import ListItem from '@/components/ListItem';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getFavouritesfromTable, insertIntoTable } from '@/src/database/coinDbService';
import {addToFavourites, removeFromFavourites} from '@/src/database/coinDbService';
import { useFocusEffect } from 'expo-router';
// import { WS_URL } from '@env';





export default function Favourites() {

  const [coinData, setCoinData] = useState<any[]>([])
  const [favChanged,setFavChanged] = useState(0)
  const wsRef = useRef<WebSocket | null>(null);

 useFocusEffect(
    useCallback(() => {

      const getFavouritelist = async () => {
        try {
          const favouritesList = await getFavouritesfromTable();
          if (Array.isArray(favouritesList)) {
            setCoinData(favouritesList);
          } else {
            console.warn("⚠️ Favourites returned is not an array:", favouritesList);
            setCoinData([]);
          }
          // console.log( "=======", favouritesList,typeof(favouritesList),Array.isArray(favouritesList))
        } catch (error) {
          console.error('❌ Error in getFavouritelist:', error);
        }
    
      }
      getFavouritelist();

    
      return () => {
        // Do something when the screen is unfocused
        // Useful for cleanup functions
      };
    }, [])
  );

useEffect(()=>{

  const getFavouritelist = async () => {
    try {
      const favouritesList = await getFavouritesfromTable();
      if (Array.isArray(favouritesList)) {
        setCoinData(favouritesList);
      } else {
        console.warn("⚠️ Favourites returned is not an array:", favouritesList);
        setCoinData([]);
      }
      // console.log( "=======", favouritesList,typeof(favouritesList),Array.isArray(favouritesList))
    } catch (error) {
      console.error('❌ Error in getFavouritelist:', error);
    }

  }
  getFavouritelist();

},[favChanged])



  const handleToggleFavourite = async (symbol: string, newValue: boolean) => {
    console.log("========== FAV handleToggleFavourite")
        if (newValue) {
          await addToFavourites(symbol);
        } else {
          await removeFromFavourites(symbol);
        }

        setFavChanged(prevData => prevData + 1);
  };


  useEffect(() => {
<<<<<<< Updated upstream
    const ws = new WebSocket("wss://stream.binance.com:9443/ws/!miniTicker@arr");
=======
    let numberofAttempts =0;
>>>>>>> Stashed changes

    function connectSocket(){

      wsRef.current = new WebSocket(WS_URL);
      const ws = wsRef.current;
  
      ws.onopen = () => {
        console.log(' Favourite WebSocket connection opened');
        numberofAttempts = 0;
      };
  
      ws.onmessage = (event) => {
        const updates = JSON.parse(event.data);
   
  
        setCoinData((prevData) => {
          if (!prevData || !prevData.length) return prevData;
  
          const updated = prevData.map((coin) => {
            const coinSymbolUSDT = coin.symbol.toUpperCase() + 'USDT';
  
            const matchedUpdate = updates.find((u: any) => u.s === coinSymbolUSDT);
  
            
  
            if (!matchedUpdate) return coin;
  
            const newPrice = parseFloat(matchedUpdate.c);
            const openPrice = parseFloat(matchedUpdate.o);
            const changePercent = ((newPrice - openPrice) / openPrice) * 100;
  
            return {
              ...coin,
              current_price: newPrice,
              price_change_percentage_24h: changePercent,
            };
          });
          return updated;
        });
  
      };
  
      ws.onerror = (error) => {
        console.error('Favourite WebSocket error:', error);
        ws.close();
      };
    
      ws.onclose = () => {
        console.log('Favourite WebSocket connection closed');
        reconnectSocket();
      }; 

      function reconnectSocket(){
        const MAX_RETRIES =10;
        if (numberofAttempts > MAX_RETRIES) {
          console.warn('Max reconnect attempts reached. Giving up.');
          return;
        }

        const delay = Math.min(Math.pow(2,numberofAttempts)*1000,30000)
        console.log("Reconnecting in ",delay/1000,"secs")
        numberofAttempts+=1;
        setTimeout(connectSocket,delay);
      }
    }
    connectSocket();
 

    return () => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.close();
      }
    };
  }, []);

  return (
    <View style={tw`flex-1`}>

      {/* Header */}
      <View style={tw`p-3 bg-blue-400`}>
        <Text style={tw`text-2xl font-bold text-white mt-11`}>Favourites</Text>
      </View>


      <FlatList
        keyExtractor={(item) => item.symbol}
        data={coinData}
        renderItem={({ item }) => (
          <ListItem
            symbol={item.symbol}
            logoUrl={item.logoUrl}
            name={item.name}
            currentPrice={item.current_price}
            priceChangePercentage24h={item.price_change_percentage_24h}
            isFav={item.isFav}
            onToggleFavourite={handleToggleFavourite}
          />
        )}
      />

    </View>

  );
}


