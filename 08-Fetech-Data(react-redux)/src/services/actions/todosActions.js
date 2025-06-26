import {GET_TODOS_SUCCESS,GET_TODOS_FAILED,GET_TODOS_REQUEST} from "../constants/todosConstants";

import axios from "axios";

export const getAllTodos =()=>{
    return async (dispatch)=>{
        dispatch({type: GET_TODOS_REQUEST});
        try {
            const response = await axios.get("https://jsonplaceholder.typicode.com/todos");
            dispatch({type: GET_TODOS_SUCCESS,payload: response.data});
        } catch (error) {
            dispatch({type: GET_TODOS_FAILED, payload: error.message});
        }
    }
}