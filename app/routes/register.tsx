import axios, { AxiosError } from "axios";
import { useState, type FormEvent } from "react";
import { Link } from "react-router";

export default function register() {
  const [errorMessage, setErrorMessage] = useState("")

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()

    const formData = new FormData(e.target as HTMLFormElement)
    const username = formData.get("username")
    const email = formData.get("email")
    const password = formData.get("password")

    console.log({ username, email, password })
    if (!username) return setErrorMessage("Username is required!")
    if (!email) return setErrorMessage("E-mail is required!")
    if (!password) return setErrorMessage("Password is required!")
    setErrorMessage("")

    try {
      const res = await axios.post("http://localhost:3000/api/auth/register", {
        username, email, password
      })
      console.log(res)
      // if (res.data) {
      //   console.log(res)
      // }
    } catch (error) {
      setErrorMessage(error.message)
      throw new Error("An unknown error occurred")
    }
  }
  
  return (
    <div>
      <h1>Create an account</h1>
      <form action="#" onSubmit={handleSubmit}>
        <div className="flex flex-col">
          <label htmlFor="username">Username</label>
          <input type="text" name="username" className="" />
        </div>
        <div className="flex flex-col">
          <label htmlFor="email">Email</label>
          <input type="text" name="email" className="" />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password">Password</label>
          <input type="text" name="password" className="" />
        </div>

        {errorMessage && <p>{errorMessage}</p>}

        <button>Register</button>
      </form>
      <Link to="/login">Already have an account?</Link>

      <div className="bg-[#EEEEEE] absolute top-0 bottom-0 right-[5%] z-0 w-fit">
        <img src="/bg.png" alt="illustrative background image" className="w-[400px] z--1 translate-x-[-32px] " />
      </div>
    </div>
  )
}
