import { Outlet } from "react-router";
import Navbar from '~/components/Navbar'

export default function layout() {
  return (
    <main className="relative  max-w-[1440px] min-h-screen mt-0 mx-auto p-8 px-16">
      <Navbar />
      <Outlet />
    </main>
  )
}
