// client/src/utils/AxiosToastError.js - IMPROVED VERSION

import toast from "react-hot-toast"

const AxiosToastError = (error) => {
    // Handle different types of errors
    if (error?.response?.data?.message) {
        // Server returned an error message
        toast.error(error.response.data.message)
    } else if (error?.message) {
        // Network or other error
        if (error.message === 'Network Error') {
            toast.error('Network error - Please check your internet connection')
        } else {
            toast.error(error.message)
        }
    } else {
        // Fallback error
        toast.error('Something went wrong. Please try again.')
    }
    
    // Log full error for debugging
    console.error('Full error details:', error)
}

export default AxiosToastError