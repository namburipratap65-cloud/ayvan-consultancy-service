import Link from 'next/link'
export default function PropertyCard({property}){
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="h-40 bg-gray-200 rounded-md mb-3 flex items-center justify-center">{property.images?.[0] ? <img src={property.images[0]} className="object-cover h-full w-full rounded-md" alt=""/> : 'Image'}</div>
      <h3 className="font-semibold">{property.title}</h3>
      <p className="text-sm text-gray-500">{property.city} • {property.country}</p>
      <p className="mt-2 font-bold">{property.price}</p>
      <Link href={`/properties/${property.id}`}><a className="mt-3 inline-block text-blue-600">View</a></Link>
    </div>
  )
}
