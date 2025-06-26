import { DECREMENT, INCREMENT, RESET } from "../constants/counterConstants";

//initial state
const initalCounter = {
    count :0,
}

//reducer
const counterReducer =(state=initalCounter, actions)=>{
    switch (actions.type) {
        case INCREMENT:
            return {
                count: state.count + 1,
            }
        case DECREMENT:
            return {
                count: state.count - 1,
            }
        case RESET:
            return {
                count: 0,
            }
    
        default:
            return state;
    }
}

export default counterReducer;