type Property = {
    id: number
    title: string,
    img: string
    bedroom: number
    bathroom: number
    price: number
    address: string
    latitude: number
    longitude: number
  }

export default function PropertyCard({ property } : { property: Property }) {
  return (
    <div className="flex items-center gap-4">
      <img src={property.img} width={256} className="aspect-[16/9] h-fit" alt="property image" />
      <div className="flex flex-col gap-3">
        <div>
          <h3 className="text-xl line-clamp-1">{property.title}</h3>
          <p className="flex items-center gap-1">
            <img src="/pin.png" alt="pin icon" width={16} />
            <span>{property.address}</span>
          </p>
        </div>

        <p className="bg-amber-300 p-1 w-fit">${property.price}</p>
      
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-gray-200 p-1 flex items-center justify-center gap-2 w-fit">
              <img width={16} src="/bed.png" alt="bed icon" />
              <p>{property.bedroom} bedroom</p>
            </div>
            <div className="bg-gray-200 p-1 flex items-center justify-center gap-2 w-fit">
              <img width={16} src="bath.png" alt="bath icon" />
              <p>{property.bathroom} bathroom</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
