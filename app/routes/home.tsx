import type { Route } from "./+types/home";
import { singlePostData, listData, userData } from "../lib/dummyData";
// import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "LamaEstate" },
    { name: "description", content: "Welcome to LamaEstate! Where you can find the best deals of real estate." },
  ];
}

export default function Home() {
  return <main className="relative  max-w-[1440px] min-h-screen mt-0 mx-auto p-8 px-16">
    <nav className="flex justify-between items-center sticky z-1">
      <div className="flex gap-12 items-center">
        <a href="/" className="flex items-center justify-center gap-2 font-bold text-xl">
          <img src="/logo.png" alt="logo" width={32} />
          <p className="mt-1">LamaEstate</p>
        </a>

        <ul className="flex items-center justify-center gap-4 mt-1">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
          <li>
            <a href="/agents">Agents</a>
          </li>
        </ul>
      </div>

      <div className="flex items-center justify-center mr-8">
        <button className="cursor-pointer px-4 py-2">
          Sign In
        </button>
        <button className="cursor-pointer bg-[#fece51] px-4 py-2 ml-2">
          Sign Up
        </button>
      </div>
    </nav>

    {/* <div className="flex flex-col gap-8 w-1/2">
      <div className="mt-16">
        <h1 className="text-4xl font-bold">Find Real Estate & Get Your Dream Place</h1>
        <p className="mt-1 text-lg text-gray-500">Your one-stop solution for real estate needs. 
          Explore properties, connect with agents, and find your dream home with ease.
          discover the best deals in the market and get expert advice from our experienced team.
          all your real estate needs in one place.
        </p>
      </div>

      <div className="flex flex-col">
        <div className="flex gap-4">
          <button className="cursor-pointer bg-black text-white p-2 px-4">Buy</button>
          <button className="cursor-pointer p-2 px-4">Rent</button>
        </div>

        <div className="flex border-1 border-gray-300 w-fit">
          <input className="pl-4 py-4 placeholder:text-gray-600 w-[128px]" type="text" placeholder="City location"/>
          <input className="pl-4 py-4 placeholder:text-gray-600 w-[128px]" type="number" placeholder="Min price" />
          <input className="pl-4 py-4 placeholder:text-gray-600 w-[128px]" type="number" placeholder="Max price" />
          <button className="cursor-pointer bg-[#fece51] py-2 px-4"><img width={24} src="/search.png" alt="search icon" /></button>
        </div>
      </div>

      <div className="flex gap-16">
        <div>
          <h2 className="text-3xl font-bold">16+</h2>
          <p>Years of Experience</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">200</h2>
          <p>Awards Gained</p>
        </div>
        <div>
          <h2 className="text-3xl font-bold">1200+</h2>
          <p>Property Ready</p>
        </div>
      </div>
    </div> */}

    {/* <div className="pt-8 mr-8 flex flex-col gap-4">
      <div className="w-full flex flex-col">
        <p>Search results for:</p>
        <label className="text-sm" htmlFor="location">Location</label>
        <input className="w-full border-1 p-2 " type="text" placeholder="City location" />
      </div>

      <div className="flex gap-4 items-center">
        <div className="flex flex-col w-fit">
          <label className="text-sm" htmlFor="location">Location</label>
          <select className="border-1 p-2" name="type" id="type">
            <option value="any" defaultValue="any">any</option>
          </select>
        </div>
        <div className="flex flex-col w-fit">
          <label className="text-sm" htmlFor="property">Property</label>
          <select className="border-1 p-2" name="property" id="property">
            <option value="any" defaultValue="any">any</option>
          </select> 
        </div>
        <div className="flex flex-col w-fit">
          <label className="text-sm" htmlFor="min">Min</label>
          <input type="number" className="border-1 p-2 max-w-24" name="min" id="min" min={0} placeholder="any" />
        </div>
        <div className="flex flex-col w-fit">
          <label className="text-sm" htmlFor="max">Max</label>
          <input type="number" className="border-1 p-2 max-w-24" name="max" id="max" placeholder="any" />
        </div>
        <div className="w-full flex flex-col">
          <label className="text-sm" htmlFor="bedrooms">Bedrooms</label>
          <input className="border-1 p-2 w-fit max-w-24" type="number" placeholder="any" />
        </div>
        <button className="w-fit cursor-pointer bg-[#fece51] py-2 px-4">
          <img width={24} src="/search.png" alt="search icon" />
        </button>
      </div>
    </div> */}

    {/* <div className="flex flex-col gap-4">
      {listData.map(property => (
        <div className="flex items-center gap-4">
          <img src={property.img} width={256} height={128} className="aspect-[16/9]" alt="property image" />
          <div className="flex flex-col gap-3">
            <div>
              <h3 className="text-2xl font-bold">{property.title}</h3>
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
      ))}
    </div> */}

    {/* For home page */}
    {/* <div className="bg-[#EEEEEE] absolute top-0 bottom-0 right-[5%] z-0 w-fit">
      <img src="/bg.png" alt="illustrative background image" className="w-[400px] z--1 translate-x-[-32px] " />
    </div> */}

  </main>;
}
