import { useEffect, useState } from 'react'
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore'
import { db } from '../../lib/firebase'
import PropertyCard from '../../components/PropertyCard'

export default function Properties(){
  const [properties, setProperties] = useState([])

  useEffect(()=>{
    const q = query(collection(db,'properties'), where('status','==','approved'), orderBy('createdAt','desc'))
    const unsub = onSnapshot(q, snap => {
      setProperties(snap.docs.map(d => ({id:d.id, ...d.data()})))
    })
    return ()=>unsub()
  },[])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Properties</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map(p => <PropertyCard key={p.id} property={p} />)}
      </div>
    </div>
  )
}
