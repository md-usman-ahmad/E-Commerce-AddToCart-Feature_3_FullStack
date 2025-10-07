// import { products } from "../constants.js";
import { ElectronicsCard } from "./electronicsCard.jsx";
import {CartContext} from "../store/contextApi"
import { useContext } from "react";

export function Electronics() {
  const {electronicsProducts} = useContext(CartContext);
  return (
    <>
      <div className="w-full flex flex-wrap justify-center mx-auto gap-3 p-4  ">
        {electronicsProducts.map((item) => {
          return (
            <ElectronicsCard  
              key={item.id}
              {...item}
            ></ElectronicsCard>
          );
        })}
      </div>
    </>
  );
}
