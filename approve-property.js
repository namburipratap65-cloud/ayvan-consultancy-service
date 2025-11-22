import admin from 'firebase-admin'

if(!admin.apps.length){
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g,'\n')
    })
  })
}

const db = admin.firestore()

export default async function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end()
  const { propertyId, action } = req.body
  try{
    if(action === 'approve'){
      await db.collection('properties').doc(propertyId).update({status:'approved', approvedAt: admin.firestore.FieldValue.serverTimestamp()})
    } else {
      await db.collection('properties').doc(propertyId).update({status:'rejected'})
    }
    res.status(200).json({ok:true})
  }catch(err){
    res.status(500).json({error:err.message})
  }
}
