import { useState } from "react"

export const Cases =()=>{

    const [iVal,setIVal]=useState(1)
    const [count,setCount]=useState(0)

    function increment(){
        if(count+iVal<=100) setCount(count+iVal)
    }

    function decrement(){
        if(count-iVal>=0) setCount(count-iVal)
    }

    return(
        <div className="bg-white flex flex-col gap-13 p-10 w-[50vw] h-[50vh] rounded-xl shadow-2xl" >
            <h1 className="text-6xl text-center" >Use States</h1>
            <div>Count:
                <span className="text-blue-500 font-semibold text-xl mx-3 " >{count}</span>
            </div>
            <div className="">
                Step:
                <input onChange={(e)=>{setIVal(parseInt(e.target.value))}} className="p-1 text-sm px-2 outline-0 focus:border-[1px] border-[1px] mx-5 w-[30%] rounded-sm" type="number" min="0" max="100" step="1"/>
            </div>
            <div className="flex items-center justify-between" >
                <button onClick={increment} className="w-[28%] cursor-pointer hover:bg-blue-300 text-center transition-all duration-200 hover:text-black p-1 bg-blue-500 rounded-sm text-white" >Increment</button>
                <button onClick={decrement} className="w-[28%] cursor-pointer hover:bg-blue-300 text-center transition-all duration-200 hover:text-black p-1 bg-blue-500 rounded-sm text-white" >Decrement</button>
                <button onClick={()=>{setCount(0)}} className="w-[28%] cursor-pointer hover:bg-blue-300 text-center transition-all duration-200 hover:text-black p-1 bg-blue-500 rounded-sm text-white" >Reset</button>
            </div>
        </div>
    )
}