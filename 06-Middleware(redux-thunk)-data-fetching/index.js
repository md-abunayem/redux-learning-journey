/*redux-thunk is a middleware for Redux that allows you to write action creators that return a function instead of an action. This function can then perform asynchronous operations (like API calls) and dispatch actions manually when those operations finish.*/

/*✅ Why is it needed?
By default, Redux only allows synchronous actions. But in real-world applications, you often need to:

Fetch data from an API

Post data to a server

Wait before dispatching (delays, timeouts)

Dispatch multiple actions in a row

👉 Redux Thunk solves this by allowing you to return a function instead of just an action object.
*/

const { createStore, applyMiddleware } = require("redux");
const thunk = require("redux-thunk");
const axios = require("axios");

//constants
const GET_TODOS_REQUEST = "GET_TODOS_REQUEST";
const GET_TODOS_SUCCESS = "GET_TODOS_SUCCESS";
const GET_TODOS_FAILED = "GET_TODOS_FAILED";
const API_URL = "https://jsonplaceholder.typicode.com/todos";

//initial state
const initialTodoState = {
  todos: [],
  isLoading: false,
  error: null,
};

//action creator
const getTodosRequest = () => {
  return {
    type: GET_TODOS_REQUEST,
  };
};

const getTodosSuccess = (todos) => {
  return {
    type: GET_TODOS_SUCCESS,
    payload: todos,
  };
};

const getTodosFailed = (error) => {
  return {
    type: GET_TODOS_FAILED,
    payload: error,
  };
};

//reducer
const todosReducer = (state = initialTodoState, action) => {
  switch (action.type) {
    case GET_TODOS_REQUEST:
      return {
        ...state,
        isLoading: true,
      };
    case GET_TODOS_SUCCESS:
      return {
        ...state,
        isLoading: false,
        todos: action.payload,
      };
    case GET_TODOS_FAILED:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

//async action creator
const fetchData = () => {
  return async (dispatch) => {
    dispatch(getTodosRequest());

    try {
      const response = await axios.get(API_URL);
      console.log(response.data);
      dispatch(getTodosSuccess(response.data))
    } catch (error) {
      console.log(error.message);
      dispatch(getTodosFailed(error.message));
    }
  };
};

//store
const store = createStore(todosReducer, applyMiddleware(thunk));

//subscribe
store.subscribe(() => {
  console.log(store.getState());
});

//dispatch
store.dispatch(fetchData());
