// // src/hooks/useFavouriteCoins.ts
// import { useEffect, useState } from 'react';
// import { getFavouritesfromTable } from '@/src/database/coinDbService';

// export const useFavouriteCoins = () => {
//   const [coinData, setCoinData] = useState([]);

//   const getFavouritelist = async () => {
//     try {
//       const favouritesList = await getFavouritesfromTable();
//       if (Array.isArray(favouritesList)) {
//         setCoinData(favouritesList);
//       } else {
//         setCoinData([]);
//       }
//     } catch (error) {
//       console.error('❌ Error fetching favourites:', error);
//     }
//   };

//   useEffect(() => {
//     getFavouritelist();
//   }, []);

//   return { coinData, refreshFavourites: getFavouritelist };
// };
