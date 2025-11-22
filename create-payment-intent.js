import Stripe from 'stripe'
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req,res){
  if(req.method !== 'POST') return res.status(405).end()
  const { amount, currency='usd' } = req.body
  try{
    const pi = await stripe.paymentIntents.create({ amount, currency })
    res.status(200).json({ clientSecret: pi.client_secret })
  }catch(err){
    res.status(500).json({ error: err.message })
  }
}
