import {configureStore} from '@reduxjs/toolkit'
import addtocart from './slice'
const store=configureStore({
    reducer:{
        carts:addtocart
    }

})
export default store