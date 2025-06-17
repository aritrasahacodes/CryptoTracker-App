import { Image } from 'expo-image';
import { Platform, TouchableOpacity, View, Text, FlatList, ActivityIndicator } from 'react-native';
import tw from 'tailwind-react-native-classnames';
import * as FileSystem from 'expo-file-system';


import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getCryptodata } from '../../src/api/CryptoService';
import ListItem from '@/components/ListItem';
import {createTable, insertIntoTable, checkIfTableExists, getCoinsfromTable} from '@/src/database/coinDbService';
import {addToFavourites, removeFromFavourites} from '@/src/database/coinDbService'
import { useFocusEffect } from 'expo-router';
// import { WS_URL } from '@env';







export default function HomeScreen() {

  const [isloading, setisLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);

  const wsRef = useRef<WebSocket | null>(null);

  useFocusEffect(
    useCallback(() => {

      console.log('📍 Database location:', `${FileSystem.documentDirectory}SQLite/`);

    const fetchCryptodata = async () => {
      setisLoading(true);

      try{
        const tableExists = checkIfTableExists();
        if (!tableExists) {
          createTable(); 
        }
  
        const initialCoinList = await getCryptodata();
        
        await insertIntoTable(initialCoinList);
        const coinList = await getCoinsfromTable();
        setData(coinList);

      } catch(error){
        console.log('❌ Error in fetchCryptodata:', error);
        console.error('❌ Error in fetchCryptodata:', error);
      }

      setisLoading(false);
    }
    fetchCryptodata();

    
      return () => {
      };
    }, [])
  );


  useEffect(() => {
<<<<<<< Updated upstream
    const ws = new WebSocket("wss://stream.binance.com:9443/ws/!miniTicker@arr");
=======
    let numberofAttempts = 0;
>>>>>>> Stashed changes


    function connectSocket(){

      wsRef.current = new WebSocket(WS_URL);
      const ws = wsRef.current;

      ws.onopen = () => {
        console.log('WebSocket connection opened');
        numberofAttempts = 0;
      };
  
      ws.onmessage = (event) => {
        const updates = JSON.parse(event.data);
  
        setData((prevData) => {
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
        console.error('WebSocket error:', error);
        ws.close();
      };
    
      ws.onclose = () => {
        console.log('WebSocket connection closed');
        reconnect();
      };  
  
      function reconnect(){
  
        const delay = Math.min(Math.pow(2,numberofAttempts)*1000,30000)
        numberofAttempts+=1;

        console.log("Connecting in ", delay/1000 ,"secs")

        setTimeout(connectSocket,delay)
        
  
      }
    }
 
    connectSocket();

    return () => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.close();
      }
    };
  }, []);









  if (isloading) {
    return (
      <View style={tw`flex-1 justify-center items-center`}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }


  const handleToggleFavourite = async (symbol: string, newValue: boolean) => {
    console.log("========== HOME handleToggleFavourite");
    if (newValue) {
      await addToFavourites(symbol);
    } else {
      await removeFromFavourites(symbol);
    }
  };


  return (

    <View style={tw`flex-1`}>


      {/* Header */}
      <View style={tw`p-3 bg-blue-400`}>
        <Text style={tw`text-2xl font-bold text-white mt-11`}>Crypto Coins</Text>
      </View>


      <FlatList
        keyExtractor={(item) => item.symbol}
        data={data}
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
