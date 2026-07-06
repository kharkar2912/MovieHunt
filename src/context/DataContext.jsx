import axios from "axios";
import { createContext, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState();

  const fetchAllProducts = async () => {
    try {
      const res = await axios.get("https://api.themoviedb.org/3/trending/movie/day?api_key=c2b2450a7d2e59a0d4e951029f99dd83");

      const productData = res.data.results;
      // console.log(productData);
      setData(productData);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DataContext.Provider value={{ data, setData, fetchAllProducts }}>
      {children}
    </DataContext.Provider>
  );
};
