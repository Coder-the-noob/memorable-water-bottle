import React from 'react';
import './Bottole.css'

const Bottole = ({bottle, handleToCart}) => {
    // console.log(bottle);
    const {img, name, price, stock} = bottle;
    return (
        <div className='card bottle'>
            <img src={img} alt="" />
            <h3>{name}</h3>
            <p>${price}</p>
            <p>Available:{stock} </p>
            <button onClick={() => handleToCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default Bottole;