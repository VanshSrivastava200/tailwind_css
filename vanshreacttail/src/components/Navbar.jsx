import {AiOutlineMenu,AiOutlineClose} from 'react-icons/ai'

export const Navbar=function(){
    return(
        <div className="text-white w-full flex justify-between items-center h-24 max-w-[1240px] mx-auto px-4">
            <h1 className=" text-3xl font-bold text-[#09ff00]">VANSH.</h1>
            <ul className="flex hidden">
                <li className="p-4">Home</li>
                <li className="p-4">Company</li>
                <li className="p-4">Resouerces</li>
                <li className="p-4">About</li>
                <li className="p-4">Contact</li>

            </ul>
            <div>
                <AiOutlineMenu size={20}/>
            </div>
            <div className="fixed top-0 left-0 h-full border-r border-r-gray-900 w-[60%] bg-[#000000] p-4">
                <h1 className="text-3xl font-bold text-[#09ff00] m-4">VANSH.</h1>
                <ul className='pt-24 uppercase'>
                    <li className="p-4 border-b border-gray-800">Home</li>
                    <li className="p-4 border-b border-gray-800">Company</li>
                    <li className="p-4 border-b border-gray-800">Resouerces</li>
                    <li className="p-4 border-b border-gray-800">About</li>
                    <li className="p-4 border-b border-gray-800">Contact</li>
                </ul>
            </div>
        </div>
    )
}