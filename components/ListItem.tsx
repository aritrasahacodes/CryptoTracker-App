import 'react-native-reanimated';
import React, { useEffect, useState } from 'react'
import { Text, TouchableOpacity, View, Image, Alert, Pressable, Dimensions, StyleSheet} from 'react-native'
import tw from 'tailwind-react-native-classnames'
import { FontAwesome } from '@expo/vector-icons';
import { Circle} from "@shopify/react-native-skia";
import type { SharedValue } from "react-native-reanimated";
import Modal from 'react-native-modal';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartesianChart, Line , useChartPressState} from "victory-native";



type ListItemProps = {
  symbol: string;
    name: string;
    logoUrl: string;
    currentPrice: number;
    priceChangePercentage24h: number;
    sparkline7d: Array;
    isFav: boolean;
    onToggleFavourite: (symbol: string, newValue: boolean) => void;
  };

const ListItem = ({
  symbol,
  logoUrl,
  name,
  currentPrice,
  priceChangePercentage24h,
  sparkline7d,
  isFav,
  onToggleFavourite
}: ListItemProps) => {

  const [modalVisible, setModalVisible] = useState(false);
  const [isFavourite,setIsFavourite]=useState(isFav);
  const priceChangeColor = priceChangePercentage24h >= 0 ? '#16a34a' : '#dc2626';
  const { state, isActive } = useChartPressState({ x: 0, y: { y: 0 } });


  const ChartDATA = Array.from({ length: 31 }, (_, i) => ({
    day: i,
    highTmp: 40 + 30 * Math.random(),
  }));
  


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


    return (
        <TouchableOpacity onPress={()=>{setModalVisible(!modalVisible)}}>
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
            <Text style={[tw`text-xs`, { color: priceChangeColor }]}> {priceChangePercentage24h != null ? priceChangePercentage24h.toFixed(2) + '%' : 'N/A'}</Text>
        </View>

        <Modal
        isVisible={modalVisible}
        style={tw`m-0 justify-end `}
        backdropOpacity={0.2}
        coverScreen={true}
        animationInTiming={150}
        onBackdropPress={() => setModalVisible(false)}>
          <SafeAreaView style={tw ` bg-white h-2/5`}>
          

          <View style={tw`flex-row justify-between items-center p-4 bg-white rounded-lg `} >

          {/* left items */}
          <View style={tw `flex-row`}>
            <TouchableOpacity onPress={toggleFavourite}>
            <FontAwesome name={isFavourite ? 'heart' : 'heart-o'} size={16} color="red" />
            </TouchableOpacity >

          <Image
            source={{
              uri: logoUrl,
            }}
            style={tw`w-20 h-20 rounded-full bg-gray-200`}
            resizeMode="contain"
          />
          <View style={tw`ml-4 mt-2`}>
            <Text style={tw`text-2xl font-bold text-gray-800`}>{name}</Text>
            <Text style={tw`text-sm text-gray-500 `}>{symbol.toUpperCase()}</Text>
          </View>
          </View>


          {/* right items */}
          <View style={tw `items-end`}>
              <Text style={tw `text-lg font-medium text-black`}>${currentPrice}</Text>
              <Text style={[tw`text-xs`, { color: priceChangeColor }]}> {priceChangePercentage24h != null ? priceChangePercentage24h.toFixed(2) + '%' : 'N/A'}</Text>
          </View>
          </View>

          <View style={{ height: 200 }}>
            <CartesianChart
              data={sparkline7d}
              xKey="x"
              yKeys={["y"]}
              chartPressState={state}
            >
              {({ points }) => (
          <>
            <Line points={points.y} color={priceChangeColor} strokeWidth={3} />
            {isActive && (
              <ToolTip x={state.x.position} y={state.y.y.position} />
            )}
          </>
        )}
            </CartesianChart>
          </View>


          </SafeAreaView>
        </Modal>
        
        </View>
      </TouchableOpacity>
    )
}

export default ListItem

function ToolTip({ x, y }: { x: SharedValue<number>; y: SharedValue<number> }) {
  return <Circle cx={x} cy={y} r={6} color="black" />;
}

