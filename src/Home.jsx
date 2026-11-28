import React,{ useContext } from 'react'
import './App.css'
import Nav from './Components/Nav'
import { Catogeries } from './Catogeries'
import { food_items } from './food'
import Cards from './Components/Cards'
import { RxCross2 } from "react-icons/rx";

import { datacontext } from './context/Usercontext'
import Cart from './Components/Cart'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { emptycart } from './redux/slice'

  export function Home(){
    let dispatch=useDispatch();
  
  let {cate,setcate,input,show,setshow}=useContext(datacontext)
  function filter(catogeries){
    if(catogeries==="All"){
      setcate(food_items);
    }
    else
    {
      const newlist=food_items.filter((items)=>(items.food_category===catogeries));
       setcate(newlist);
    }

  }
  let selector=useSelector((state)=>state.carts);
  let subtotal=selector.reduce((total,item)=>total+item.qty*item.price,0);
  let deliveryfee=150;
  let tax=subtotal*0.5/100;
  let total=Math.floor(subtotal+deliveryfee+tax);
  return (
    <div className='bg-[#E6CFF2] w-full min-h-screen '>
        <Nav />
        {!input? <div className='flex flex-wrap justify-center items-center w-[100%] gap-5 '>
          {Catogeries.map((items)=>{
            return<div className=' flex justify-start items-start w-[115px] h-[115px] flex-col gap-5 bg-white p-3 text-[15px] font-semibold shadow-lg rounded-lg hover:bg-[#EFDEF7] cursor-pointer transition-all duration-300 ' onClick={()=>filter(items.name)}>
              {items.icon}
              {items.name}
              </div>
          })}
       </div>:null}
        
       
       <div className='w-full  flex flex-wrap justify-center items-center pt-8 pb-8 px-5 gap-5'>
          {cate.length>1?cate.map((items)=>(
            <Cards id={items.id} image={items.food_image} name={items.food_name} price={items.price} type={items.food_type}/>

          )):<div  className='text-xl text-black text-center font-semibold pt-8'>No Dish Found</div>}

        </div>

        <div className={`w-[90%] md:w-[50vw] h-full fixed top-0 right-0 bg-white p-6 shadow-lg transition-all duration-1000 overflow-auto flex flex-col items-center ${show?"translate-x-0":"translate-x-full"}`}>
          <header className='flex w-full justify-between items-center text-[#B471D6] font-semibold'>
            <span>Order items</span>
            <RxCross2 className='text-[20px] hover:text-black cursor-pointer'onClick={()=>setshow(false)}/>
          </header>

          {selector.length>0?<>
          <div  className='flex flex-col  gap-5 w-full mt-6'>
            { selector.map((item)=>(
              <Cart image={item.image} name={item.name} price={item.price} id={item.id} qty={item.qty} /> 
            ))}
          </div>
          <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8'>
            <div className='w-full flex justify-between items-center'>
              <span className='text-md font-semibold'>Subtotal</span>
              <span className='text-[#B471D6] text-md font-semibold'>Rs {subtotal}/-</span>
            </div>
            <div className='w-full flex justify-between items-center'>
              <span className='text-md font-semibold'>Deliveryfee</span>
              <span className='text-[#B471D6] text-md font-semibold'>Rs {deliveryfee}/-</span>
            </div>
            <div className='w-full flex justify-between items-center'>
              <span className='text-md font-semibold'>Taxes</span>
              <span className='text-[#B471D6] text-md font-semibold'>Rs {tax}/-</span>
            </div>
          </div>
          <div className='w-full flex  justify-between items-center mt-3 mb-8 px-8'>
              <span className='text-md font-semibold'>Total</span>
              <span className='text-[#B471D6] text-md font-semibold'>Rs {total}/-</span>
          </div>
            <button className='bg-[#725F96] text-white font-semibold w-[70%] rounded-lg p-2 transition-all hover:bg-[#9283AF] hover:cursor-pointer'onClick={()=>{toast.success("Order Placed"); dispatch(emptycart())}} > Place Order</button>
            </>:
            <div className='text-xl text-[#B471D6] text-center font-semibold pt-8'>Empty Cart...</div>}
      </div>

    </div>
    
        
        
      
  )
}

