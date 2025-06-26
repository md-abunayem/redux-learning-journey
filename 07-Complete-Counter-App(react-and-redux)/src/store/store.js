import counterReducer from "../services/reducers/counterReducer";
import {createStore} from "redux";


//store 
const store = createStore(counterReducer);
export default store;