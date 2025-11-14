import axios from "axios";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


const fetchJoke = createAsyncThunk("jokes/jokecategory", async function (category) {
    return axios.get(`https://api.chucknorris.io/jokes/random?category=${category}`)
        .then(function (result) {
            console.log(result.data.value)
            return result.data.value
        })
})

const initialState = {
    joke: "",
    isLoading: false
}
const jokeSlice = createSlice({
    name: "joke",
    initialState,
    reducers: {
        clearJoke(state) {
            state.joke = "";
        }
    },
    extraReducers: (build) => {
        build.addCase(fetchJoke.pending, function (state) {
            state.isLoading = true
        }).addCase(fetchJoke.fulfilled, (state, action) => {
            state.joke = action.payload
            state.isLoading = false
        }).addCase(fetchJoke.rejected, (state) => {
            state.isLoading = false
        })
    }
})
export default jokeSlice

export { fetchJoke }
