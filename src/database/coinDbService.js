import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('coins_data.db');

export const createTable = async () => {
    try {
      db.execSync(`
      CREATE TABLE IF NOT EXISTS cryptocoins (
        symbol TEXT PRIMARY KEY NOT NULL,
        logoUrl TEXT,
        name TEXT,
        current_price REAL,
        price_change_percentage_24h REAL,
        isFav bool
      );
      `);
      console.log('✅ Table created cryptocoins');
      return db;
    } catch (error) {
      console.error('❌ Error creating table', error);
      throw error;
    }
  };

 export const insertIntoTable = async (coinData) => {
    try {
        // db.execSync(`DELETE FROM cryptocoins;`);

        
      coinData.map((coin) => {
        db.runSync(
          `INSERT INTO cryptocoins (symbol, logoUrl, name, current_price, price_change_percentage_24h, isFav)
           VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT(symbol) DO UPDATE SET
             current_price = excluded.current_price,
             price_change_percentage_24h = excluded.price_change_percentage_24h`,
          [
            coin.symbol,
            coin.image,
            coin.name,
            coin.current_price,
            coin.price_change_percentage_24h,
            0
          ]
        );        
      });
    console.log('✅ Data Inserted in Table: cryptocoins');
    } catch (error) {
      console.error('❌ Error inserting data:', error);
      throw error;
    }
  }

  export const addToFavourites = (coinsymbol) =>{
    const isFav = 1;  
    try{
        db.runSync(
            `UPDATE cryptocoins
             SET isFav = ?
             WHERE symbol = ?`,
            [isFav, coinsymbol]
          );

    } catch(error) {
        console.error('❌ Error in addToFavourites:', error);
        console.log('❌ Error in addToFavourites:', error);
    }
  }

  export const removeFromFavourites = (coinsymbol) => {
    const isFav = 0;  
    try{
        db.runSync(
            `UPDATE cryptocoins
             SET isFav = ?
             WHERE symbol = ?`,
            [isFav, coinsymbol]
          );

    } catch(error) {
        console.error('❌ Error in removeFromFavourites:', error);
        console.log('❌ Error in removeFromFavourites:', error);
    }

  }

  export const checkIfTableExists = () =>{
    try{
      const result = db.getAllSync(`
      SELECT name FROM sqlite_master 
      WHERE type='table' AND name='cryptocoins';
    `);
      if (result.length > 0) {
        console.log('✅ Table "cryptocoins" exists');
        return true;
      } else {
        console.log('ℹ️ Table "cryptocoins" does NOT exist');
        return false;
      }
    } catch (error) {
      console.error('❌ Error in checkIfTableExists:', error);
      console.log('❌ Error in checkIfTableExists:', error);
      throw error;
    }
  }

  export const getFavouritesfromTable = () => {
    try{
        const result = db.getAllSync(`
          SELECT * FROM cryptocoins 
          WHERE isFav='1';
        `);

        return result;
    } catch (error) {
      console.error('❌ Error in getFavouritesfromTable:', error);
      console.log('❌ Error in getFavouritesfromTable:', error);
    }
  }

  export const getCoinsfromTable = () => {
    try{
      const result = db.getAllSync(`
        SELECT * FROM cryptocoins;
      `);

      return result;
    } catch(error) {
      console.error('❌ Error in getCoinsfromTable:', error);
      console.log('❌ Error in getCoinsfromTable:', error);
    }
  }