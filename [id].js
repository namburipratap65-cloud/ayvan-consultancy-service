import { useRouter } from 'next/router'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import { useEffect, useState } from 'react'

export default function PropertyDetail(){
  const router = useRouter()
  const { id } = router.query
  const [property, setProperty] = useState(null)

  useEffect(()=>{
    if(!id) return
    const ref = doc(db,'properties',id)
    const unsub = onSnapshot(ref, snap => setProperty({id: snap.id, ...snap.data()}))
    return ()=>unsub()
  },[id])

  if(!property) return <div>Loading...</div>
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold">{property.title}</h1>
      <p className="text-gray-500">{property.city} • {property.country}</p>
      <p className="mt-4">{property.description}</p>
      <p className="mt-4 font-bold">{property.price}</p>
    </div>
  )
}
