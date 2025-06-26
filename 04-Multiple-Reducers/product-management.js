const { createStore, combineReducers} = require("redux");


//product constants
const GET_PRODUCTS = "GET_PRODUCTS";
const ADD_PRODUCT = "ADD_PRODUCT";

//cart constants
const GET_CART_ITEMS = "GET_CART_ITEMS";
const ADD_CART_ITEM = "ADD_CART_ITEM";


//initial product state
const initial_products ={
    products: ["Sugar", "Shampu"],
    no_of_products: 2,
}

//initial cart state 
const initial_cart_products = {
    cart : ["shampu"],
    no_of_products : 1,
}

//action creator for product
const getProducts = () =>{
    return {
        type: GET_PRODUCTS,
    }
}

const addProduct = (new_product) =>{
    return {
        type: ADD_PRODUCT,
        payload : new_product
    }
}


//action creator for the cart
const getCart =()=>{
    return {
        type : GET_CART_ITEMS
    }
}

const addCart =(new_cart_item)=>{
    return {
        type: "ADD_CART_ITEM",
        payload : new_cart_item
    }
}



//reducer for product 
const productReducer =(state = initial_products, action)=>{
    switch (action.type) {
        case GET_PRODUCTS:
            return {
                ...state
            }
            break;
        case ADD_PRODUCT:
            return {
                products : [...state.products, action.payload],
                no_of_products: state.no_of_products + 1
            }
            break;
    
        default:
            return state
            break;
    }
}

//reducer for cart 
const cartReducer = (state = initial_cart_products, action) =>{
    switch (action.type) {
        case GET_CART_ITEMS:
            return {
                ...state
            }
            break;
        case ADD_CART_ITEM:
            return {
                cart : [...state.cart, action.payload],
                no_of_products: state.no_of_products + 1
            }
            break;
    
        default:
            return state
            break;
    }
}

//combine reduers
const rootReducer = combineReducers({
    productR : productReducer,     //productR can be productState(as key)
    cartR : cartReducer,           //cartR can be cartState (as key)
})

//create store 
const store = createStore(rootReducer);

//subscribe() product
store.subscribe(()=>{
    console.log(store.getState());
})


//dispatch product
store.dispatch(getProducts());
store.dispatch(addProduct("Water"));
store.dispatch(addProduct("Book"));

//dispatch cart 
store.dispatch(getCart())
store.dispatch(addCart("mango"))