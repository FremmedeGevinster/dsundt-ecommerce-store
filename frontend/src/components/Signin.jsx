import React, { useState, useContext, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { UserContext } from '../context/AuthContext';
import GoogleLogo from "../pictures/7123025_logo_google_g_icon.svg"

function Signin() {
  const { user, googleLogin } = useContext(UserContext);
  const [signingIn, setSigningIn] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message;
  const redirectTo = location.state?.from || "/"; // where to go after signing in

  // As soon as the user is signed in (or already was), leave the sign-in page
  useEffect(() => {
    if (user) navigate(redirectTo, { replace: true });
  }, [user]);

  const handleGoogleLogin = async () => {
    setSigningIn(true);
    await googleLogin();
    setSigningIn(false);
  }

  return (
    <div className='flex justify-center px-4 py-16 sm:py-24'>
      <div className='w-full max-w-[400px] rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm sm:p-10'>

        <h1 className='text-2xl font-semibold text-gray-900'>Welcome back</h1>
        <p className='mt-2 text-sm text-gray-500'>
          Sign in to save favorites, check out and see your orders.
        </p>

        {message && (
          <p className='mt-6 rounded-md bg-orange-50 px-3 py-2 text-sm text-pmOran'>{message}</p>
        )}

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={signingIn}
          className='mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-800 shadow-sm transition duration-200 hover:bg-gray-50 hover:shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-pmOran focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60'
        >
          {signingIn ? (
            <div className='h-5 w-5 animate-spin rounded-full border-2 border-gray-200 border-t-gray-600'></div>
          ) : (
            <img src={GoogleLogo} className='h-5 w-5' alt="" />
          )}
          {signingIn ? "Signing in..." : "Continue with Google"}
        </button>

        <p className='mt-6 text-xs text-gray-400'>
          This is a demo store. We only use your Google account to sign you in.
        </p>
      </div>
    </div>
  )
}

export default Signin