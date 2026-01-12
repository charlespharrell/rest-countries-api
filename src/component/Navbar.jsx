"use client"

import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "@/context/ThemeContext";
   
const Navbar = () => {
    const {isDark, toggleTheme} = useTheme()

  
    return ( 
        <nav className={`flex
                        fixed 
                        w-full
                        top-0
                        z-50
                        left-0
                        justify-between
                        shadow-lg
                        text-sm 
                        sm:text-base
                        font-bold
                        p-4
                        sm:p-6
                        flex-row
                        border-b-2
                      border-b-[hsl(0,0%,50%)]
                 ${isDark? "bg-[hsl(0,0%,97%)]" : "bg-[hsl(209,23%,22%)]" }
                 ${isDark? "text-black":"text-white "}  `}>
            <div className= "">
                <div className="text-sm sm:text-lg">
                    Where in the world
                </div>
            </div>

            <div className= "flex  items-center flex-row justify-between cursor-pointer gap-2 sm:gap-5">
                <div className=" pt-1 text-lg"
                    onClick={toggleTheme}>
                {isDark ? <FaSun className="text-black"/>:<FaMoon className="text-white"/>}
                </div>
                
                <div className="text-xs sm:text-base">{isDark? 'Light mode' : 'Dark mode'}</div>
            </div>

        </nav>
     );
}
 
export default Navbar;