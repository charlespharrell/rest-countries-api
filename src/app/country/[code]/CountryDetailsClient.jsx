'use client' 

import { useTheme } from "@/context/ThemeContext"
import BackButton from "@/component/BackButton"

export default function CountryDetailsClient({country}) {
    const {isDark} = useTheme()
  return (
    <div className={`max-w-7xl 

                    mx-auto w-full
                    min-h-screen
                     px-6  
                     sm:px-10 
                     lg:px-14 py-10 
                     ${isDark 
          ? 'bg-white text-black' 
          : 'bg-[hsl(207,26%,17%)] text-white'
        }
                     `}>
  
    <div className='pb-8'>
      <BackButton  />
    </div>

      <div className='flex flex-col lg:flex-row gap-10 lg:gap-20'>      
       
        <div className='w-full lg:w-1/2 relative overflow-hidden rounded-lg shadow'>
            <img src={country.flags.svg} alt={country.name} className=' w-full h-full object-cover' />
        </div> 

        <div className='w-full lg:w-1/2 flex flex-col gap-8'>
      
            <h1 className='text-2xl sm:text-3xl font-bold'>
              {country.name}
            </h1>

        <div className='flex flex-col sm:flex-row gap-8'>

          <div className='flex-1 space-y-2'>
            <p><b>Native Name: </b>{country.nativeName}</p>
            <p><b> Population: </b>{country.population} </p>
            <p><b>Region: </b>{country.region}</p>
            <p><b>Capital: </b>{country.capital}</p>
            <p><b>Subregion: </b>{country.subregion}</p>
          </div>

          <div className='flex-1 space-y-2'>
            <p><b>Top Level Domain: </b>{country.topLevelDomain}</p>
            <p><b>Currencies: </b>{country.currencies.map(currency => currency.name).join(', ')}</p>
            <p><b>Languages: </b>{country.languages.map(currency => currency.name).join(', ')}</p>
          </div>
        </div>
          
          
        </div>

        {/* <div>
          <p><b>Border Countries: </b>{country.borders}</p>
        </div> */}
      </div>

    </div>
  )
}
