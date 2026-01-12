'use client'

import { useTheme } from "@/context/ThemeContext";

const Search = ({searchQuery, setSearchQuery}) => {
   const {isDark, toggleTheme} = useTheme()

    return ( 
        <div className="w-full  max-w-md mx-auto">
          <input
             type='text' 
             placeholder='Search for a Country...'
             value={searchQuery}
             onChange={(e)=>setSearchQuery(e.target.value)}
             className={`
                  w-full
                  flex-1
                  p-3 
                  sm:w-80
                  sm:max-w-md
                  md:w-96
                  pr-10
                  shadow-lg
                  font-bold                
                  placeholder:opacity-70 
                  hover:shadow-md transition-all
                  rounded-md
                  border border-gray-400 
                  ${isDark ? 'bg-[hsl(0,0%,97%)] placeholder:text-black text-[hsl(200,15%,8%)]':'bg-[hsl(209,23%,22%)] placeholder:text-white text-[hsl(0,100%,100%)]'}
                  `}
                  
               />
            
          
        </div>
     );
}
 
export default Search;