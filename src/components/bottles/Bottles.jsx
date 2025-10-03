import React, { use, useEffect, useState } from "react";
import Bottole from "../Bottole/Bottole";
import "./Bottoles.css";
import {
  addToStoreCart,
  getStoreCart,
  removeFromCart,
} from "../../Utilities/localStorage";
import Cart from "../Cart/Cart";

const Bottles = ({ bottlesPromise }) => {
  const bottles = use(bottlesPromise);
  const [cart, setCart] = useState([]);

  // useEffect
  useEffect(() => {
    const storedCartIds = getStoreCart();
    // console.log(storedCartIds, bottles);
    const storedCart = [];

    for (const id of storedCartIds) {
      console.log(id);
      const cartBottle = bottles.find((bottle) => bottle.id === id);
      if (cartBottle) {
        storedCart.push(cartBottle);
      }
    }
    console.log("stored cart", storedCart);
    setCart(storedCart);
  }, [bottles]);

  const handleToCart = (bottle) => {
    // console.log('bottole will be added to the cart', bottle);
    const newCart = [...cart, bottle];
    setCart(newCart);

    // save the bottle id in the storage
    addToStoreCart(bottle.id);
  };

  const handleremoveFromCart = (id) => {
    const remainingCart = cart.filter((bottle) => bottle.id !== id);
    setCart(remainingCart);
    removeFromCart(id);
  };
  //   console.log(bottles);
  return (
    <div>
      <h2>Bottoles: {bottles.length}</h2>
      <p>Added to Cart:{cart.length}</p>
      <Cart cart={cart} handleremoveFromCart={handleremoveFromCart}></Cart>
      <div className="bottles-container">
        {bottles.map((bottle) => (
          <Bottole
            key={bottle.id}
            handleToCart={handleToCart}
            bottle={bottle}
          ></Bottole>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
