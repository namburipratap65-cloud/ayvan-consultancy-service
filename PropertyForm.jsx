import { useState } from 'react'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../lib/firebase'

export default function PropertyForm({user}){
  const [form,setForm] = useState({title:'', price:'', country:'India', city:'', type:'Land', description:''})
  const [files,setFiles] = useState([])
  const [loading,setLoading] = useState(false)

  async function uploadImages(){
    const urls = []
    for(const file of files){
      const storageRef = ref(storage, `properties/${Date.now()}_${file.name}`)
      const snap = await uploadBytesResumable(storageRef, file)
      const url = await getDownloadURL(snap.ref)
      urls.push(url)
    }
    return urls
  }

  const submit = async (e)=>{
    e.preventDefault(); setLoading(true)
    const imageUrls = await uploadImages()
    await addDoc(collection(db,'properties'),{
      ...form,
      images: imageUrls,
      ownerId: user.uid,
      status: 'pending',
      createdAt: serverTimestamp()
    })
    setLoading(false)
    alert('Property posted — pending admin approval')
  }

  return (
    <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded-xl shadow">
      <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="w-full p-3 border rounded" />
      <input placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} className="w-full p-3 border rounded" />
      <input placeholder="City" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} className="w-full p-3 border rounded" />
      <select value={form.country} onChange={e=>setForm({...form,country:e.target.value})} className="w-full p-3 border rounded">
        <option>India</option>
        <option>USA</option>
      </select>
      <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="w-full p-3 border rounded" />
      <input type="file" multiple onChange={e=>setFiles([...e.target.files])} />
      <button disabled={loading} className="bg-blue-600 text-white p-3 rounded w-full">{loading? 'Posting...' : 'Post Property'}</button>
    </form>
  )
}
