import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    locationPresent: false,
    lat: 18.5204,
    lon: 73.8567
}

const locationSlice = createSlice({
    name: 'location', 
    initialState, 
    reducers: {
        setLocation: (state, action) => {
            state.locationPresent = true
            state.lat = action.payload.lat
            state.lon = action.payload.lon
        }
    }
})

export const {setLocation} = locationSlice.actions
export default locationSlice.reducer