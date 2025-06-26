import {configureStore} from "@reduxjs/toolkit";

import counterReducer from "../features/counter/counterSlice"   //counter imported as counterReducer hare because of default export(can change name at other file)

const store = configureStore({
    reducer : {                     //can store multiple reducer inside it 
        counter : counterReducer,
    }
})

export default store;