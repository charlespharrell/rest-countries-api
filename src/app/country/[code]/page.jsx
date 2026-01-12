import data from '@/data/data.json'
import BackButton from '@/component/BackButton'
import CountryDetailsClient from './CountryDetailsClient'

export default async function CountryDetails({params}) {
  
 const { code } = await params

  const country = data.find(
    c => c.alpha3Code === code
  )

    if (!country){
        return <div>Country not found</div>
    }
  return (
    <CountryDetailsClient country={country}/>
    
  )
}