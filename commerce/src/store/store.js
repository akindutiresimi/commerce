import {configureStore} from "@reduxjs/toolkit"
// import counterReducer from ""./counterSlice.js"
import { dummyDataApi } from "../apis/dummyDataApi.js"

export const store = configureStore({
    reducer: {
        [dummyDataApi.reducerPath]: dummyDataApi.reducer,
    
    },
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware().concat(dummyDataApi.middleware)
})