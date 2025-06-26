//1. state
//2. action
//3. reducer function
//4. create store
//5. subscribe to store
//6. dispatch(action)


const {createStore} = require("redux");

//Counter app
//Constant declaration--->>Using constants prevents typos and helps with IDE auto-suggestions.
const INCREMENT = "INCREMENT";
const DECREMENT = 'DECREMENT';
const RESET = 'RESET';
const INCREMENT_BY_VALUE = 'INCREMENT_BY_VALUE';

//1. initial state declaration
const initialCounterState = {
    count: 0
};

//2. Action creator  --> action is an object like {type: "INCREMENT"}-->> we use action creator function because of  reusability, Avoid typos and hardcoding,Support payload/data, cleaner code 
//We use many action creators because they make your code feel like that remote — clear, direct, and purpose-built.
const incrementCounter=()=>{
    return {
        type: INCREMENT,
    }
}

const decrementCounter=()=>{
    return {
        type: DECREMENT,
    }
}

const resetCounter=()=>{
    return {
        type: RESET,
    }
}

const incrementCounterByValue =(value)=>{
    return {
        type: INCREMENT_BY_VALUE,
        payload: value
    }
}

//3. ruducer function
const reducerCounter = (state , action)=>{
    switch (action.type) {
        case INCREMENT:
            return {
                ...state,
                count: state.count + 1
            }
            break;
    
        case DECREMENT:
            return {
                ...state,
                count: state.count - 1,
            }
            break;
        case INCREMENT_BY_VALUE:
            return {
                ...state,
                count: state.count + action.payload,
            }
            break;
    
        case RESET:
            return {
                ...state,
                count: 0
            }
            break;
    
        default:
            return state;
    }
}

//4. create store 
const store = createStore(reducerCounter, initialCounterState);   // createStore(reducerCounte, initialState) or can give it at reducer's state = initalState

//5. subscribe store 
store.subscribe(()=>{
    console.log("State updated:", store.getState());
})

//6. dispatch action
// store.dispatch(incrementCounter());      
// store.dispatch(incrementCounter());
// store.dispatch(resetCounter());
// store.dispatch(decrementCounter());
// store.dispatch(decrementCounter());
store.dispatch(incrementCounterByValue(5));
store.dispatch(incrementCounterByValue(10));