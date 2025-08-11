import { Link, NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center sticky z-1">
      <div className="flex gap-12 items-center">
        <NavLink to="/" className="flex items-center justify-center gap-2 font-bold text-xl">
          <img src="/logo.png" alt="logo" width={32} />
          <p className="mt-1">LamaEstate</p>
        </NavLink>

        <ul className="flex items-center justify-center gap-4 mt-1">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
          <li>
            <NavLink to="/agents">Agents</NavLink>
          </li>
        </ul>
      </div>

      <div className="flex items-center justify-center mr-8">
        <Link to="/login" className="cursor-pointer px-4 py-2">
          Sign In
        </Link>
        <Link to="/register" className="cursor-pointer bg-[#fece51] px-4 py-2 ml-2">
          Sign Up
        </Link>
      </div>
    </nav>
  )
}
