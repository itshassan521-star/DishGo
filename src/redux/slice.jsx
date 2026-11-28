import {createSlice} from "@reduxjs/toolkit"


export const addtocart=createSlice({
    name:'carts',
    initialState:[],
    reducers:{
        additem:(state,action)=>{
            let existitem=state.find((item)=>item.id==action.payload.id)
            if(existitem){
               return state.map((item)=>(item.id===action.payload.id?{...item,qty:item.qty+1}:item))
            }else{
                state.push(action.payload);
            }
            
        },

        removeitem:(state,action)=>{
            return state.filter((items)=>items.id!==action.payload)
        },
        increaseqty:(state,action)=>{
             return state.map((item)=>(item.id===action.payload?{...item,qty:item.qty+1}:item))
        },
         decreaseqty:(state,action)=>{
             return state.map((item)=>(item.id===action.payload?{...item,qty:item.qty-1}:item))
        },
        emptycart:(state)=>{
            return [];
        }
    }


})
export const { additem, removeitem,increaseqty,decreaseqty,emptycart } =addtocart.actions
export default addtocart.reducer