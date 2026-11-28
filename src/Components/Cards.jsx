import image1 from '../assets/image1.avif'
import { TbMichelinStarGreen } from "react-icons/tb";
import { GiChicken } from "react-icons/gi";
import { useDispatch } from "react-redux"
import { additem } from '../redux/slice';
import { toast } from 'react-toastify';
function Cards({image,name,price,type,id}){
    
    const dispatch=useDispatch()

  return (
    <div className='w-[250px] h-[335px] bg-white p-3 flex flex-col gap-3 rounded-lg shadow-2xl hover:border-2 border-black '>
        <div className='w-[100%] h-[60%] overflow-hidden rounded-lg '>
            <img src={image} alt="" className='object-cover'/>
        </div>
        <div className='font-semibold text-[18px]'>
        {name}
        </div>
        <div className='w-full flex justify-between text-[#B471D6] font-bold'>
            <div>
                Rs {price}/-
            </div>
            <div className='flex gap-1 justify-center items-center'>
                {type==="veg"?<TbMichelinStarGreen/> :<GiChicken/>}
                
                <span>{type}</span>
            </div>
        </div>
         <button className='bg-[#725F96] font-semibold w-full rounded-lg p-2 transition-all hover:bg-[#9283AF] hover:cursor-pointer text-white'onClick={()=>{dispatch(additem({id:id ,name:name,price:price,image:image,qty:1})); toast.success("item added") }}>Add to Cart</button>

    </div>
  )
}
export default Cards
