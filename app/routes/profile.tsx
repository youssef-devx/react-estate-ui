import { useState } from 'react'
import Navbar from '~/components/Navbar'
import PropertyCard from '~/components/PropertyCard'
import { listData, userData } from '~/lib/dummyData'

export default function profile() {
  const [chatClosed, setChatClosed] = useState(false)
  
  return (
    <>
      <div className='flex flex-col gap-8 w-[60%] mt-8'>
        <div className="flex justify-between">
          <div className="flex flex-col gap-4">
            <h2 className='text-3xl'>Profile</h2>
            <div className='flex items-center gap-2'>
              <span>Avatar: </span>
              <img width={32} className='w-8 h-8 rounded-[50%] object-cover' src={userData.img} alt="profile image" />
            </div>
            <p>
              <span>Username: </span>
              <b>{userData.name}</b>
            </p>
            <p>
              <span>E-mail: </span>
              <b>{userData.email}</b>
            </p>
          </div>
          <button className='cursor-pointer py-2 px-4 bg-white border-1 h-fit'>Update Profile</button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className='text-3xl '>My list</h2>
            <button className='cursor-pointer py-2 px-4 bg-white border-1 h-fit'>Create New Post</button>
          </div>

          <div className="flex flex-col gap-4">
            {listData.map(property => <PropertyCard property={property} />)}
          </div>
        </div>
      </div>

      {/* For home page */}
      <div className="bg-[#EEEEEE] absolute top-0 bottom-0 right-[5%] z-0 w-fit">
        <div className="p-4 pt-24 flex flex-col gap-4">
            <h2 className='text-3xl '>Messages</h2>
            <div className="flex flex-col gap-2">
              <div  onClick={() => setChatClosed(false)} className="flex items-center gap-4 bg-white p-2">
                <div className='flex items-center gap-2'>
                  <img width={32} className='w-8 h-8 rounded-[50%] object-cover' src={userData.img} alt="profile image" />
                  <span>{userData.name}</span>
                </div>
                <p className='text-sm text-gray-500'>This is the last message showed here</p>
              </div>
              <div  onClick={() => setChatClosed(false)} className="flex items-center gap-4 bg-white p-2">
                <div className='flex items-center gap-2'>
                  <img width={32} className='w-8 h-8 rounded-[50%] object-cover' src={userData.img} alt="profile image" />
                  <span>{userData.name}</span>
                </div>
                <p className='text-sm text-gray-500'>This is the last message showed here</p>
              </div>
              <div  onClick={() => setChatClosed(false)} className="flex items-center gap-4 bg-white p-2">
                <div className='flex items-center gap-2'>
                  <img width={32} className='w-8 h-8 rounded-[50%] object-cover' src={userData.img} alt="profile image" />
                  <span>{userData.name}</span>
                </div>
                <p className='text-sm text-gray-500'>This is the last message showed here</p>
              </div>
              <div  onClick={() => setChatClosed(false)} className="flex items-center gap-4 bg-white p-2">
                <div className='flex items-center gap-2'>
                  <img width={32} className='w-8 h-8 rounded-[50%] object-cover' src={userData.img} alt="profile image" />
                  <span>{userData.name}</span>
                </div>
                <p className='text-sm text-gray-500'>This is the last message showed here</p>
              </div>
              <div  onClick={() => setChatClosed(false)} className="flex items-center gap-4 bg-white p-2">
                <div className='flex items-center gap-2'>
                  <img width={32} className='w-8 h-8 rounded-[50%] object-cover' src={userData.img} alt="profile image" />
                  <span>{userData.name}</span>
                </div>
                <p className='text-sm text-gray-500'>This is the last message showed here</p>
              </div>
              <div  onClick={() => setChatClosed(false)} className="flex items-center gap-4 bg-white p-2">
                <div className='flex items-center gap-2'>
                  <img width={32} className='w-8 h-8 rounded-[50%] object-cover' src={userData.img} alt="profile image" />
                  <span>{userData.name}</span>
                </div>
                <p className='text-sm text-gray-500'>This is the last message showed here</p>
              </div>
            </div>
        </div>

        <div className={`${chatClosed ? "w-0 hidden" : "w-[400px]"} flex flex-col w-[400px] border-1 border-gray-300 fixed bottom-0`}>
          <div className="bg-amber-100 flex justify-between p-2">
            <div className='flex items-center gap-2'>
              <img width={24} className='w-8 h-8 rounded-[50%] object-cover' src={userData.img} alt="profile image" />
              <span>{userData.name}</span>
            </div>
            <button onClick={() => setChatClosed(true)} className="cursor-pointer pr-2">X</button>
          </div>

          <div className=" h-[320px] flex flex-col gap-2 overflow-y-scroll bg-white p-2">
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0 items-end text-right'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from me</p>
              <span className='pr-2 text-xs text-gray-400'>1h ago</span>
            </div>
            <div className='flex flex-col gap-0'>
              <p className="text-sm p-2 bg-gray-100 w-fit">This is from you</p>
              <span className='pl-2 text-xs text-gray-400'>1h ago</span>
            </div>
          </div>

          <div className="flex items-center">
            <input type="text" className='w-[80%] h-full p-2 bg-white ' />
            <button className="w-[20%] cursor-pointer bg-[#fece51] px-4 py-2">Send</button>
          </div>
        </div>
      </div>
    </>
  )
}
