import React from 'react'
import image1 from '../assets/image1.avif'
import { ImBin } from "react-icons/im";
import { useDispatch } from 'react-redux';
import { decreaseqty, increaseqty, removeitem } from '../redux/slice';
function Cart({name,image,price,qty,id}){
    const dispatch=useDispatch()
  return (
    <div className=' flex justify-between w-full h-[120px] p-2 shadow-lg  rounded-lg '>
        <div className='w-[60%] h-full  flex gap-5 '>
            <div className='w-[60%] h-full overflow-hidden  rounded-lg'>
                <img src={image} alt=""className='object-cover rounded-lg' />
            </div>
            <div className='w-[40%] h-full flex flex-col gap-4'>
                <div className='text-[15px] font-semibold'>{name}</div>
                <div className=' w-[110px] h-[50px] rounded-lg overflow-hidden flex shadow-lg border-2 border-black bg-slate-200 font-semibold'>

                    <button className='w-[30%] h-full flex justify-center items-center bg-white cursor-pointer text-[20px]' onClick={()=>qty>1?dispatch(decreaseqty(id)):1}>-</button>

                    <span className='w-[40%] h-full  flex justify-center items-center text-[20px]'>{qty}</span>

                    <button className='w-[30%] h-full flex justify-center items-center bg-white cursor-pointer text-[20px]'onClick={()=>dispatch(increaseqty(id))}>+</button>
                </div>
            </div>
        </div>
        <div  className='flex flex-col justify-start items-end gap-6 '>
            <span className='text-xl text-[#B471D6] font-semibold'>Rs {price}/-</span>
            <ImBin className='w-[30px] h-[20px] text-red-500 cursor-pointer' onClick={()=>{ 
            dispatch(removeitem(id))}} />
        </div>
    </div>
  )
}
export default Cart
