'use client'
// import data from '../data/data.json'
import data from '@/data/data.json'
import Search from './Search';
import Filter from './Filter';
import { useTheme } from '@/context/ThemeContext';
import { useState } from 'react';
import CountryCard from './CountryCard';

const HomeContent =  () => {
    const {isDark} = useTheme()
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedRegion, setSelectedRegion] = useState('')
  
    const filteredCountries = data.filter(country =>{

    const matchesSearch = country.name.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesRegion =
       selectedRegion === '' || country.region === selectedRegion

    return matchesSearch && matchesRegion

    })
  return ( 
    <div className={`
            max-w-full
          
            w-full
            ${isDark ? 'bg-[hsl(0,100%,100%)] text-[hsl(200,15%,8%)]':
                      'bg-[hsl(207,26%,17%)] text-[hsl(0,100%,100%)]'}`}
    >
      <div className='flex 
                      flex-col
                      sm:flex-row
                      sm:items-center
                      gap-6
                      px-6
                      py-6
                      sm:justify-between'>
        <Search searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
        />
        <Filter selectedRegion={selectedRegion}
                setSelectedRegion={setSelectedRegion}             
        />       
      </div>

      <div className='grid grid-cols-1 md:grid-cols-4 sm:grid-cols-2  gap-10 p-6'>
      {filteredCountries.map((country)=>(
        <CountryCard  key={country.name} country={country}/>
      ))}
      </div>
    </div>
   );
}
export default HomeContent;

// 

