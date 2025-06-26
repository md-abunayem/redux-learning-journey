const {createStore} = require("redux");

// defining constants --->>> so, we can get suggestion for eliminating mistake
const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";
const ADD_USER = "ADD_USER";


//1. state 

//for counter(app-1/component-2)
const initialCounterState = {
    count: 0
}

//for user(app-2/component-2)
const initialUserState ={
    users : [{"name": "Nayem"}]
}

//2. Action--> It is an Object--> contains type and payload(payload is the part of the action object that carries the data needed to update the state.)

//increament counter
const increamentCounter = () =>{
    return {
        type: INCREMENT
    };
};

//decrement counter
const decrementCounter =()=>{
    return {
        type: DECREMENT
    }
}

const addUser = () =>{
    return {
        type: ADD_USER,
        payload: {name : "Sadaat"}
    }
}

// 3. Reducer ->> create reducer for counter
const counterReducer =(state = initialCounterState, action)=>{
    switch (action.type) {
    case INCREMENT:
            return {
                ...state,
                count: state.count + 1,
            }
            break;
    case DECREMENT:
            return {
                ...state,
                count: state.count - 1
            }
            break;
    
        default:
            return state
            break;
    }
}


// 4. store -->> Methods: 1.getState(), 2. dispatch(), 3.subscribe()
/*
🔹 getState()
Returns the current state of the Redux store.

🔹 dispatch(action)
Sends an action to the store to update the state using reducers.

🔹 subscribe(listener)
Registers a callback to be called whenever the state changes.
*/

//create store
const store = createStore(counterReducer);

store.subscribe(()=>{
    console.log(store.getState());
});


//5. dispatch action
store.dispatch(increamentCounter())  //{ count: 1 }
store.dispatch(increamentCounter())  //{ count: 2 }
store.dispatch(decrementCounter())   //{ count: 1 }
store.dispatch(decrementCounter())   //{ count: 0 }
store.dispatch(decrementCounter())   //{ count: -1 }
store.dispatch(decrementCounter())   //{ count: -2 }