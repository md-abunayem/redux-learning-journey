import { GET_TODOS_FAILED, GET_TODOS_REQUEST, GET_TODOS_SUCCESS } from "../constants/todosConstants";
import { getAllTodos } from "../actions/todosActions";

//initail state
const initialTodos = {
    todos : [],
    error: null,
    isLoading : false
}


const todosReducer = (state=initialTodos, action)=>{
    switch (action.type) {
        case GET_TODOS_REQUEST:
            return {
                ...state,
                isLoading: true
            }
        case GET_TODOS_SUCCESS:
            return {
                ...state,
                todos: action.payload,
                isLoading: false
            }
        case GET_TODOS_FAILED:
            return {
                ...state,
                isLoading: false,
                error : action.payload
            }
    
        default:
            return state 
    }
}

export default todosReducer;