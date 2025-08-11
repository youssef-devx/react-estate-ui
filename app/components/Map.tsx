import { useState } from 'react'
// import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import type { LatLngTuple } from 'leaflet'
import "node_modules/leaflet/dist/leaflet.css"

export default function Map() {
  const [position, setPosition] = useState<LatLngTuple>([51.505, -0.09])

  return (
    // <MapContainer center={position} zoom={13} scrollWheelZoom={false} className="w-full ">
    //   <TileLayer
    //     attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    //     url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    //   />
    //   <Marker position={position}>
    //     <Popup>
    //       A pretty CSS3 popup. <br /> Easily customizable.
    //     </Popup>
    //   </Marker>
    // </MapContainer>
    <></>
  )
}
