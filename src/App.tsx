import { useState, useEffect } from 'react'
import { supabase } from './types/supabase/supabase.js'
import Createcontest from './components/createcontest.js'

export default function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    async function practice() {
      const { data, error } = await supabase
  .from('contests')
  .select('*')

  console.log('DATA:', data)
  console.log('ERROR:', error)

      if (error) {
        console.error(error)
        return
      }

      setData(data)
    }

    practice()
  }, [])

  return (
    <>
      <h1>Contests</h1>
      <Createcontest/>

      {data.map(contest => (
        <div key={contest.id}>
          <h2>{contest.title}</h2>
          <img src={contest.image_url}/>
        </div>
      ))}
    </>
  )
}