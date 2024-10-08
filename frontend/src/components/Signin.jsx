import React, { useState, useContext } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { UserContext } from '../context/AuthContext';
import Logo from "../pictures/7123025_logo_google_g_icon.svg"

function Signin() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const AuthContext = useContext(UserContext);
  const { login, googleLogin } = AuthContext;

  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message || "Welcome! Please sign in.";

  const handleGoogleLogin = async (event) => {
    event.preventDefault();
    try {
      await googleLogin();
      console.log("success login");
      navigate("/");
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className='mx-auto w-full max-w-[800px] text-center px-4 md:px-10 my-10'>
      <div>
        <h2 className='text-[22px]'>{message}</h2>
        <div className='max-w-[350px] mx-auto h-[400px] bg-[#162441] rounded-md'>
          <div className='p-5 flex flex-col justify-center h-full items-center'>
            <img src={Logo} className='w-[100px] h-[100px]' alt="" />
            <div className='mb-[45px]'>
              <h2 className='text-[18px] text-white'>Login using google:</h2>
              <button onClick={(e) => { handleGoogleLogin(e) }} className='max-w-[600px] w-full text-white mx-auto p-3 rounded-[4px] bg-[#34A853] px-[30px] xs:px-[50px]'>
                <div className='flex items-center justify-between gap-2'>
                  <img src={Logo} className='w-[30px] h-[30px] bg-white rounded-full' alt="" />
                  <p>Sign in with google</p>
                </div>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Signin