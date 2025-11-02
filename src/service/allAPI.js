import commonAPI from "./commonAPIs";
import BASE_URL from "./ServerURL";

//add booking
export const addBookingAPI = async (reqBody)=>{
    return await commonAPI("POST", `${BASE_URL}/booking-data`, reqBody)
}

//view all bookings
export const viewAllBookingsAPI = async ()=>{
    return await commonAPI("GET", `${BASE_URL}/booking-data`, {})
}

//get selected booking
export const viewSelectedBooking = async (id) =>{
    return await commonAPI("GET", `${BASE_URL}/booking-data/${id}`, {})
}

//update booking
export const updateBooking = async (id, reqBody) =>{
    return await commonAPI("PUT", `${BASE_URL}/booking-data/${id}`, reqBody)
}

//delete booking
export const deleteBooking = async (id) =>{
    return await commonAPI("DELETE", `${BASE_URL}/booking-data/${id}`, {})
}