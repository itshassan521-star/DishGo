import React from 'react'
import { TiThSmall } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { GiNoodles } from "react-icons/gi";
import { MdRestaurantMenu } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { PiHamburgerFill } from "react-icons/pi";
export const Catogeries=[
  {
    id:1,
    name:"All",
    icon:<TiThSmall className='text-black w-[60px] h-[60px]' />
 },
  {
    id:2,
    name:"Breakfast",
    icon:< MdOutlineFreeBreakfast className='text-black w-[60px] h-[60px]'/>
 },
  {
    id:3,
    name:"Soups",
    icon:<LuSoup className='text-black w-[60px] h-[60px]' />
 },
  {
    id:4,
    name:"Pasta",
    icon:<GiNoodles className='text-black w-[60px] h-[60px]' />
 },
  {
    id:5,
    name:"Main_course",
    icon:<MdRestaurantMenu className='text-black w-[60px] h-[60px]' />
 },
  {
    id:6,
    name:"Pizza",
    icon:<GiFullPizza className='text-black w-[60px] h-[60px]'/>
 },
  {
    id:7,
    name:"Burger",
    icon:<PiHamburgerFill className='text-black w-[60px] h-[60px]' />
 }
]
