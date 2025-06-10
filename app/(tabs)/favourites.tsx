import { View, Text, FlatList } from 'react-native';
import tw from 'tailwind-react-native-classnames';
import ListItem from '@/components/ListItem';
import { useEffect, useState } from 'react';
import { getFavouritesfromTable } from '@/src/database/coinDbService';
import {addToFavourites, removeFromFavourites} from '@/src/database/coinDbService';





export default function Favourites() {

  const [coinData, setCoinData] = useState([]);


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
})



  const handleToggleFavourite = async (symbol: string, newValue: boolean) => {
    console.log("========== FAV handleToggleFavourite")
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
            currentPrice={item.currentPrice}
            priceChangePercentage24h={item.priceChangePercentage24h}
            isFav={item.isFav}
            onToggleFavourite={handleToggleFavourite}
          />
        )}
      />

    </View>

  );
}


