import Link from "next/link";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";

export default function CountryCard({ country }) {
  const { isDark } = useTheme();
  
  return(
    <Link
          href={`/country/${country.alpha3Code}`}
          className={`
             border-4
             border-blue-900
             block
             rounded-lg
             overflow-hidden
             shadow
             ${isDark ? 'bg-[hsl(0,0%,99%)] text-[hsl(200,15%,8%)]':'bg-[hsl(207,26%,17%)] text-[hsl(0,100%,100%)]'}
           `}>
            
            <Image 
            src={country.flags.svg}
            alt={`${country.name} flag`}
            width={320}
            height={200}
            className='w-full object-cover'
            />
            <div className='p-5'>
              <div className='font-bold text-black pb-3'>{country.name}</div>
              <div className=' text-black pb-1'>Population: {country.population}</div>
              <div className=' text-black pb-1'>Region: {country.region}</div>
              <div className=' text-black pb-1'>Capital: {country.capital}</div>
            </div>
        </Link>
  )
}