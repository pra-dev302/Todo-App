import React from 'react'
import delete_icon from '../assets/delete_icon.png'
import not_tick from '../assets/not_tick.jpg'
import correct_icon from '../assets/correct_icon.jpg'

const Todo_items = ({text, id, isComplete, deleteTodo, toggle}) => {
  return (
    <div className='flex items-center my-3 gap-2'>
      
      <div onClick={()=>{toggle(id)}} className='flex flex-1 items-center cursor-pointer'>
        <img src={isComplete ? correct_icon : not_tick} alt="" className='w-5' />
        <p className={`tex-slate-700 ml-4 text-[17px] decoration-slate-500 ${isComplete ? "line-through" : ""}`}>
        {text}</p>
      </div>

    <img onClick={()=>{deleteTodo(id)}} src={delete_icon} alt="" className='w-6 cursor-pointer ' />
      
    </div>
  )
}

export default Todo_items
