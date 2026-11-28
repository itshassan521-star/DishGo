import  React,{ useContext, useEffect } from "react";
import { IoFastFoodOutline } from "react-icons/io5";
import { IoSearchSharp } from "react-icons/io5";
import { GiShoppingCart } from "react-icons/gi";
import { datacontext } from "../context/Usercontext";
import { food_items } from "../food";
import { useSelector } from "react-redux";

function Nav(){
  const selector=useSelector((state)=>state.carts)
  const {input,setinput,cate,setcate,show,setshow}=useContext(datacontext);
  useEffect(()=>{
    let newlist=food_items.filter((items)=>(items.food_name.includes(input)||items.food_name.toLowerCase().includes(input)))
    setcate(newlist)
  },[input])
  return (
    <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-8'>
      <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-md'>
        <IoFastFoodOutline className='w-7 h-7 text-black' />
      </div>
      <form onSubmit={(e)=>e.preventDefault()} className='flex  items-center w-[40%] h-[60px] bg-white rounded-md px-5 gap-5 shadow-md md:w-[70%]' >
        <IoSearchSharp className='text-black w-5 h-5' />
        <input
          type="text"
          placeholder="Search items......"
          className='w-[100%] outline-none text-[16px] md:text-[20px]'
          onChange={(e)=>setinput(e.target.value)} value={input}
        />
      </form>
      <div className='w-[60px] h-[60px] bg-white flex justify-center items-center  rounded-md shadow-md relative cursor-pointer hover:bg-[#EFDEF7] transition-all duration-300' onClick={()=>setshow(true)}>
        <span className='absolute top-0 right-2 text-black '>{selector.length}</span>
        <GiShoppingCart className='w-7 h-7 text-black' />
      </div>
    </div>
  );
}

export default Nav;
