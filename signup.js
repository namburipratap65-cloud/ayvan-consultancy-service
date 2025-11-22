import { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { useRouter } from 'next/router'

export default function Signup(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const router = useRouter()

  const submit = async(e)=>{
    e.preventDefault()
    try{
      await createUserWithEmailAndPassword(auth,email,password)
      router.push('/')
    }catch(err){
      alert(err.message)
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md mx-auto p-6 bg-white rounded">
      <h2 className="text-xl font-bold mb-4">Sign up</h2>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-3 border mb-2" />
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full p-3 border mb-4" />
      <button className="w-full p-3 bg-blue-600 text-white rounded">Create Account</button>
    </form>
  )
}
