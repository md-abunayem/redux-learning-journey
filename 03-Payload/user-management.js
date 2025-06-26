//constant
const ADD_USER = 'ADD_USER';

const {createStore} = require("redux");

//1.declare initial state
const initialUsersState = {
    users : ["Nayem"],
    count : 1,
}

//2. action creator 
const addUser =(new_user)=>{
    return {
        type: ADD_USER,
        payload: new_user
    }
}

//3. reducer 
const usersReducer =(state = initialUsersState, action)=>{
    switch (action.type) {
        case ADD_USER:
            return {
                users: [...state.users, action.payload],
                count: state.count + 1,
            }
            break;
    
        default:
            return state;
    }
}


//4. create store 
const store = createStore(usersReducer);

//5. subscribe() =>>listen
store.subscribe(()=>{
    console.log(store.getState())
});


//6. dispatch action
store.dispatch(addUser("Saddat"));  //{ users: [ 'Nayem', 'Saddat' ], count: 2 }
store.dispatch(addUser("Michel"));  //{ users: [ 'Nayem', 'Saddat', 'Michel' ], count: 3 }
store.dispatch(addUser("Jhon")); //{ users: [ 'Nayem', 'Saddat', 'Michel', 'Jhon' ], count: 4 }
store.dispatch(addUser("David"));  //{ users: [ 'Nayem', 'Saddat', 'Michel', 'Jhon', 'David' ], count: 5 }

