 import { createSlice } from '@reduxjs/toolkit'
import userReducer from "./userSlice"
// Define the initial state using that type
const initialState= {
 
}

export const userSlice = createSlice({
  name: 'user',
 initialState:{
    userData: null
 },
  reducers: {
    setUserData:(state, action)=>{
        state.userData = action.payload

    }


  }
})

// Action creators are generated for each case reducer function
export const { setUserData  } = userSlice.actions
export default userSlice.reducer