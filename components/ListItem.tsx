import React, { useEffect, useState } from 'react'
import { Text, TouchableOpacity, View, Image} from 'react-native'
import tw from 'tailwind-react-native-classnames'
import { FontAwesome } from '@expo/vector-icons';
import {addToFavourites, removeFromFavourites} from '@/src/database/coinDbService'



type ListItemProps = {
  symbol: string;
    name: string;
    logoUrl: string;
    currentPrice: number;
    priceChangePercentage24h: number;
    isFav: boolean;
    onToggleFavourite: (symbol: string, newValue: boolean) => void;
  };

const ListItem = ({
  symbol,
  logoUrl,
  name,
  currentPrice,
  priceChangePercentage24h,
  isFav,
  onToggleFavourite
}: ListItemProps) => {

  const toggleFavourite = () => {
    if (isFavourite) {
      setIsFavourite(false);
      isFav= false;
    } else {
      setIsFavourite(true);
      isFav= true;
    }
    onToggleFavourite(symbol, !isFavourite);
    console.log("Togglefavourite ",symbol,isFavourite)
  };

  const [isFavourite,setIsFavourite]=useState(isFav);
  const priceChangeColor = priceChangePercentage24h >= 0 ? 'text-green-500' : 'text-red-500';



    return (
        <TouchableOpacity >
        <View style={tw`flex-row justify-between items-center p-4 bg-white rounded-lg shadow-md`} >

        {/* left items */}
        <View style={tw `flex-row`}>
          <TouchableOpacity onPress={toggleFavourite}>
          <FontAwesome name={isFavourite ? 'heart' : 'heart-o'} size={16} color="red" />
          </TouchableOpacity >

        <Image
          source={{
            uri: logoUrl,
          }}
          style={tw`w-12 h-12 rounded-full`}
          resizeMode="contain"
        />
        <View style={tw`ml-4`}>
          <Text style={tw`text-base font-semibold text-gray-800`}>{name}</Text>
          <Text style={tw`text-sm text-gray-500 `}>{symbol.toUpperCase()}</Text>
        </View>
        </View>


        {/* right items */}
        <View style={tw `items-end`}>
            <Text style={tw `text-sm font-medium text-black`}>${currentPrice}</Text>
            <Text style={tw `text-xs ${priceChangeColor}`}> {priceChangePercentage24h != null ? priceChangePercentage24h.toFixed(2) + '%' : 'N/A'}</Text>
        </View>


        </View>
      </TouchableOpacity>
    )
}

export default ListItem
