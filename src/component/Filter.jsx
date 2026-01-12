'use client'

import { useTheme } from "@/context/ThemeContext";

const Filter = ({selectedRegion, setSelectedRegion}) => {
  const {isDark, toggleTheme} = useTheme()

    return ( 
         <div className=''>
          <select 
            value={selectedRegion} 
            onChange = {(e) => setSelectedRegion(e.target.value)}   
            className={`
                w-[50%]
                sm:w-48   
                shadow-lg          
                p-3
                leading-loose
                rounded
                 ${isDark ? 'bg-[hsl(0,0%,97%)] text-[hsl(200,15%,8%)]'
                  :'bg-[hsl(209,23%,22%)] text-[hsl(0,100%,100%)]'}`}
                >
            <option value= ''>Filter by region</option>
            <option value= 'Africa'>Africa</option>
            <option value= 'Americas'>America</option>
            <option value= 'Asia'>Asia</option>
            <option value= 'Europe'>Europe</option>
            <option value= 'Oceania'>Oceania</option>
          </select> 
        </div>
     );
}
 
export default Filter;