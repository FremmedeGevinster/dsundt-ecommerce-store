import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/AuthContext'
import { StorageContext } from '../context/StorageContext';

function Account() { // ! Most of functions not in use, account page not setup.

  const [file, setFile] = useState("");

  const AuthUser = useContext(UserContext);
  const Storage = useContext(StorageContext);

  const { logout, user, updateUserInfo } = AuthUser;
  const { uploadFile, downloadURL} = Storage;

  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await logout()
      console.log("logged out");
      navigate("/");
    } catch (error) {
      console.error(error)
    }
  }

  const displayName = user.displayName;
  const email = user.email;
  const photoURL = user.photoURL;
  const emailVerified = user.emailVerified;
  const uid = user.uid

  const handlePictureUpdate = async () => {
    await uploadFile(uid, file);
    await handlePictureChange();
  }

  const handlePictureChange = async () => {
    const ans = await downloadURL(uid);
    try {
      await updateUserInfo({photoURL: ans});
      console.log("New profile picture added");
    } catch (error) {
      console.error(error)
      console.log("error in updating user info");
    }
  }

  


  

  return (
    <div className='flex flex-col gap-4 p-4'>
        <div>Welcome, {displayName}</div>
        <div>Current Email: {email}</div>

        <img className='h-[100px] w-[100px]' src={photoURL} alt="" />
        <div className='flex flex-row'>
          <input type="file" onChange={(e) => {setFile(e.target.files[0])}}/>
          <p className='px-4 py-2 border-[1px] bg-gray-300' onClick={handlePictureUpdate}>Update photo</p>
        </div>

        <div>Email Verified: {emailVerified?"Yes" : "No"}</div>
        <div>User Id: {uid}</div>
        <button className='py-3 px-5 bg-red-300 border-[1px] max-w-[120px]' onClick={handleSubmit}>Logout</button>
    </div>
  )
}

export default Account