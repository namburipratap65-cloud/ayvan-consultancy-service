import { useState, useEffect } from 'react'
import PropertyForm from '../components/PropertyForm'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../lib/firebase'

export default function PostProperty(){
  const [user, setUser] = useState(null)
  useEffect(()=> onAuthStateChanged(auth,u=>setUser(u)),[])
  if(!user) return <div className="max-w-md mx-auto p-6 bg-white rounded">Please sign in to post a property.</div>
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Post a Property</h1>
      <PropertyForm user={user} />
    </div>
  )
}
