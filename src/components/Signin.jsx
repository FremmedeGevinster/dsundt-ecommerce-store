import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserContext } from '../context/AuthContext';

function Signin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const AuthContext = useContext(UserContext);
  const { login, googleLogin } = AuthContext;

  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await login(email, password);
      console.log("success login");
      navigate("/account");
    } catch (error) {
      console.error(error)
    }
  }

  const handleGoogleLogin = async (event) => {
    event.preventDefault();
    try {
      await googleLogin();
      console.log("success login");
      navigate("/account");
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className='mx-auto w-full max-w-[800px] text-center'>
      <div>
        <h1 className='text-3xl font-bold'>Don´t have an account? <Link className='underline' to="/signup">Sign up</Link></h1>
        <div>
          <form className='flex flex-col gap-2 w-full'>
            <div className='flex flex-col max-w-[600px] mx-auto w-full'>
              <label className='text-left'>Email: </label>
              <input className=' w-full mx-auto px-3 py-3 border-[1px] rounded-[4px]' onChange={(e) => {setEmail(e.target.value)}}/>
            </div>
            <div className='flex flex-col max-w-[600px] mx-auto w-full'>
              <label className='text-left'>Password: </label>
              <input className='w-full mx-auto px-3 py-3 border-[1px] rounded-[4px]' type="password" onChange={(e) => {setPassword(e.target.value)}}/>
            </div>
            <button onClick={(e) => {handleSubmit(e)}} className='max-w-[600px] w-full border-[1px] mx-auto my-4 p-3 rounded-[4px] bg-blue-100'>Sign In</button>
          </form>
          <button onClick={(e) => {handleGoogleLogin(e)}} className='max-w-[600px] w-full border-[1px] mx-auto p-3 rounded-[4px] bg-green-100'>Sign in with google</button>
        </div>
      </div>
    </div>
  )
}

export default Signin