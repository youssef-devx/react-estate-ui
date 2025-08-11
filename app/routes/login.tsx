import { Link } from "react-router";

export default function login() {
  return (
    <div>
      <h1>Login to your account</h1>
      <div className="flex flex-col">
        <label htmlFor="username-or-email">Username or E-mail</label>
        <input type="text" name="username-or-email" className="" />
      </div>
      <div className="flex flex-col">
        <label htmlFor="password">Password</label>
        <input type="text" name="password" className="" />
      </div>

      <button>Login</button>
      <Link to="/register">Don't have an account?</Link>

      <div className="bg-[#EEEEEE] absolute top-0 bottom-0 right-[5%] z-0 w-fit">
        <img src="/bg.png" alt="illustrative background image" className="w-[400px] z--1 translate-x-[-32px] " />
      </div>
    </div>
  )
}
