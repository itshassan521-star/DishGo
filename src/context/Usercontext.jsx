import React, { createContext, useState } from 'react'
import { food_items } from '../food'
export const datacontext=createContext()
function Usercontext({children}){
    const [input,setinput]=useState("")
    const [cate,setcate]=useState(food_items)
    const [show,setshow]=useState(false)
    const data={
        input,
        setinput,
        cate,
        setcate,
        show,
        setshow
    }
  return (
    <div>
        <datacontext.Provider value={data}>
        {children}
        </datacontext.Provider>

    </div>
  )
}
export default Usercontext
