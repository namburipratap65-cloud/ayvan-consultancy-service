import Razorpay from 'razorpay'
const razorpay = new Razorpay({ key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY, key_secret: process.env.RAZORPAY_SECRET })

export default async function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end()
  const { amount, currency='INR', receipt } = req.body
  try{
    const order = await razorpay.orders.create({ amount, currency, receipt })
    res.status(200).json(order)
  }catch(err){
    res.status(500).json({ error: err.message })
  }
}
