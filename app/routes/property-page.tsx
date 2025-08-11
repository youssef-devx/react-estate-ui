import Map from "~/components/Map";
import Navbar from "~/components/Navbar";
import { singlePostData, userData } from "~/lib/dummyData";

export default function propertyPage() {
  return <main className="relative  max-w-[1440px] min-h-screen mt-0 mx-auto p-8 px-16">
    <Navbar />
    <div className="flex flex-col gap-8 w-[60%]">
      <div className="flex gap-4 w-full mt-8">
        <img src={singlePostData.images[0]} alt="property image" className="w-[75%] bg-contain aspect-[16/9]" />
        <div className="flex flex-col justify-between gap-4">
          <img src={singlePostData.images[1]} className="aspect-[16/9] w-full h-[30%]" alt="secondary property image" />
          <img src={singlePostData.images[2]} className="aspect-[16/9] w-full h-[30%]" alt="secondary property image" />
          <img src={singlePostData.images[3]} className="aspect-[16/9] w-full h-[30%]" alt="secondary property image" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items center">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl ">Beautiful Apartment</h2>
            <p className="flex items-center gap-1 text-gray-500">
              <img width={16} src="/pin.png" alt="pin icon" />
              <span>{singlePostData.address}</span>
            </p>
            <p className="bg-amber-300 p-1 w-fit">${singlePostData.price}</p>
          </div>

          <div className="flex flex-col items-center justify-center p-4 bg-[#fece5150]">
            <img className="aspect-square bg-cover w-12 h-12 rounded-[50%]" src={userData.img} alt="user profile image" />
            <p>{userData.name}</p>
          </div>
        </div>

        <p className="text-sm">
          <strong>Description: </strong>
          {singlePostData.description}
        </p>
      </div>
    </div>  

    <div className="bg-[#EEEEEE] absolute top-0 bottom-0 right-[5%] z-0 w-fit">
      <div className="w-[400px] p-4 pt-24 flex flex-col gap-4">
        <div>
          <b>General</b>
          <div className="mt-1 bg-white flex flex-col gap-0">
            <div className="flex items-center gap-2 p-2">
              <img src="/utility.png" alt="utility icon" width={24} />
              <div className="flex flex-col gap-0">
                <b>Utilities</b>
                <p>Renter is responsible</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2">
              <img src="/pet.png" alt="pet icon" width={24} />
              <div className="flex flex-col gap-0">
                <b>Pet Policy</b>
                <p>Pets allowed</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2">
              <img src="/fee.png" alt="fee icon" width={24} />
              <div className="flex flex-col gap-0">
                <b>Property Feeds</b>
                <p>Must have 3x the rent in total household income</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <b>Room Sizes</b>
          <div className="mt-1 flex items-center gap-2">
            <div className="flex items-center gap-2 bg-white p-2 text-sm">
              <img src="/size.png" alt="size icon" width={24} />
              <p>{singlePostData.size} sqft</p>
            </div>
            <div className="flex items-center gap-2 bg-white p-2 text-sm">
              <img src="/bed.png" alt="bed icon" width={24} />
              <p>{singlePostData.bedRooms} bed(s)</p>
            </div>
            <div className="flex items-center gap-2 bg-white p-2 text-sm">
              <img src="/bath.png" alt="bath icon" width={24} />
              <p>{singlePostData.bathroom} bathroom(s)</p>
            </div>
          </div>
        </div>

        <div>
          <b>Nearby Places</b>
          <div className="mt-1 bg-white flex gap-0">
            <div className="flex items-center gap-4 justify-between p-2">
              <img src="/school.png" alt="school icon" width={24} />
              <div className="flex flex-col gap-0 text-sm">
                <b>School</b>
                <p>{singlePostData.school}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2">
              <img src="/bus.png" alt="bus icon" width={24} />
              <div className="flex flex-col gap-0 text-sm">
                <b>Bus</b>
                <p>{singlePostData.bus}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2">
              <img src="/restaurant.png" alt="restaurant icon" width={24} />
              <div className="flex flex-col gap-0 text-sm">
                <b>Restaurant</b>
                <p>{singlePostData.restaurant}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <b>Location</b>
          <div className="flex flex-col gap-2">
            {/* <Map /> */}

            <div className="flex justify-between items-center">
              <button className="flex items-center gap-2 bg-white px-2 border-1 border-gray-400 cursor-pointer py-4 text-sm ">
                <img src="/chat.png" alt="chat icon" width={16} />
                <p>Send a Message</p>
              </button>
              <button className="flex items-center gap-2 bg-white px-2 border-1 border-gray-400 cursor-pointer py-4 text-sm ">
                <img src="/save.png" alt="save icon" width={16} />
                <p>Save the Property</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
}
