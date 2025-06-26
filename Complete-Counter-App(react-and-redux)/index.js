/*The redux-logger middleware is used to log Redux actions and state changes in the console, which helps you debug and understand how your Redux store is working.*/

//Output:
/*action @ 12:00:00.000 SOME_ACTION
prev state: { ... }
action     : { type: 'SOME_ACTION', payload: ... }
next state : { ... }
*/

//product management
const { createStore, applyMiddleware } = require("redux");
const {default: logger} = require("redux-logger")

//Constants
const ADD_PRODUCT = "ADD_PRODUCT";
const GET_PRODUCTS = "GET_PRODUCTS";
//1. initial state
const initialProducts = {
  products: ["Sugar", "Oil"],
  noOfProducts: 2,
};

//2. action creator
const getProducts = () => {
  return {
    type: "GET_PRODUCTS",
  };
};

const addProduct = (newProduct) => {
  return {
    type: "ADD_PRODUCT",
    payload: newProduct,
  };
};

//3. reducer
const productReducer = (state = initialProducts, action) => {
  switch (action.type) {
    case GET_PRODUCTS:
      return {
        ...state,
      };
    case ADD_PRODUCT:
      return {
        products: [...state.products, action.payload],
        noOfProducts: state.noOfProducts + 1,
      };

    default:
      return state
  }
};

//4. Create store
const store = createStore(productReducer, applyMiddleware(logger));

//5. subscribe
store.subscribe(() => {
  console.log(store.getState());
});

//6. dispatch actions
store.dispatch(getProducts());
store.dispatch(addProduct("mango"))
