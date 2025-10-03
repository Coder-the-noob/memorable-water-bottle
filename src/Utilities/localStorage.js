/***
 * 1.to get something from local storage, you will get it as a string
 * 
 * 2. convert this to javascript object/array
 * 
 */

const getCartFromLocalStorage = () =>{
    const storedCartstring = localStorage.getItem('cart');

    if(storedCartstring){
        const storedCart = JSON.parse(storedCartstring);
        return storedCart;
    }
    return [];
}

const saveCartToLocalStorage = cart =>{
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringified);
}

const addItemToCartLocalStorage = id =>{
    const cart = getCartFromLocalStorage();
    const newCart = [...cart, id];

    // save new cart to the local storage
    saveCartToLocalStorage(newCart);


}

const removeFromLocalStorage = id => {
    const storedCart = getCartFromLocalStorage();
    const remainingCart = storedCart.filter(storedId => storedId !== id);
    saveCartToLocalStorage(remainingCart);
}

export {getCartFromLocalStorage as getStoreCart, addItemToCartLocalStorage as addToStoreCart, removeFromLocalStorage as removeFromCart}