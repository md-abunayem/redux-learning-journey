import {createSlice,createAsyncThunk} from "@reduxjs/toolkit";
import axios from 'axios';
import reducer from "../../../../../09-Counter-App(redux-toolkit)/src/app/features/counter/counterSlice";


//fetch data
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
    return response.data;
})

const postsSlice = createSlice({
    name : "posts",
    initialState: {
        isLoading: false,
        posts: [],
        error: null
    },
    reducers: {},
    extraReducers: (builder)=>{
        builder.addCase(fetchPosts.pending,(state)=>{
            state.isLoading=true;
        });
        builder.addCase(fetchPosts.fulfilled,(state,action)=>{
            state.isLoading=false;
            state.posts = action.payload;
            state.error = null;
        });
        builder.addCase(fetchPosts.rejected,(state)=>{
            state.isLoading=false;
            state.error = action.error.message
        });
    }

});

export default postsSlice.reducer;