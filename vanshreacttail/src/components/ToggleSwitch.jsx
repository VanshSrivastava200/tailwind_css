import { useState } from "react"
import { FaSun, FaMoon } from "react-icons/fa";


// export const ToggleSwitch =()=>{
//     const [mode,setMode]=useState(false)
//     return(
//         <div onClick={()=>{if(mode) {setMode(false)} else {setMode(true)}}} 
//         className={`h-auto w-[110px] cursor-pointer transition-all duration-500 items-center  flex rounded-full border-[2px]  ${mode?"justify-start border-gray-500 bg-white":"justify-end bg-black-500 border-gray-400"}`}>
//             <span className={`h-[45px] text-sm flex justify-center items-center m-[5px] w-[45px] rounded-full border-[2px] transition-all duration-500 font-semibold ${mode?"border-black text-black":"text-white border-white"}`}>
//                 {mode?<FaSun/>:<FaMoon/>}
//             </span>
//         </div>
//     )
// }

export const ToggleSwitch =()=>{
    const [mode,setMode]=useState(false)
    return(
        <div onClick={()=>{if(mode) {setMode(false)} else {setMode(true)}}} 
        className={`h-auto w-[110px] cursor-pointer transition-all duration-500 items-center  flex rounded-full border-[2px]  ${mode?"justify-end border-gray-500 bg-white":"justify-start bg-black-500 border-gray-400"}`}>
            <span className={`h-[45px] text-5xl flex justify-center items-center m-[5px] w-[45px] rounded-full transition-all duration-500 font-semibold`}>
                {mode?<FaSun className="text-black"/>:<FaMoon className="text-white"/>}
            </span>
        </div>
    )
}