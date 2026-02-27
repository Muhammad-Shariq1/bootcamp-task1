import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayOut'
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/inputs/input';
import { validateEmail } from '../../utils/helper';
import ProfilePhotoSelector from '../../components/inputs/profilePhotoSelector';
import axios from 'axios';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/UserContext';
import uploadImage from '../../utils/uploadImage';

const SignUp = () => {


const[profilePic,setProfilePic] = useState(null)
const[fullName,setFullName] = useState("")
const[email,setEmail] = useState("")
const[password,setPassword] = useState("")

const[error,setError] = useState(null)

const {updateUser} = useContext(UserContext)

const navigate = useNavigate();

const handleSignUp = async (e) => {

 e.preventDefault();

 console.log("=== Form Submit Started ===");
 console.log("=== profilePic state ===", profilePic);

 let profileImageUrl = "";

 if(!fullName){
  setError("Please enter ur name ")
  return;
 }

 if(!validateEmail(email)){
  setError("Please enter a valid email address ")
  return;
 }

 if(!password){
  setError("Please enter a password ")
  return;
 }

 setError("");

// signup API call


try{

 if (profilePic){
    try {
        console.log("=== Uploading image ===", profilePic);
        const imgUploadRes = await uploadImage(profilePic);
        console.log("=== Image Upload Response ===", imgUploadRes);
        console.log("=== Image Upload Response imageUrl ===", imgUploadRes?.imageUrl);

        profileImageUrl = imgUploadRes?.imageUrl ||
                         imgUploadRes?.data?.imageUrl ||
                         imgUploadRes?.image ||
                         imgUploadRes?.url ||
                         "";

        console.log("=== Final profileImageUrl ===", profileImageUrl);
    } catch (uploadError) {
        console.error("Image upload error:", uploadError);
        profileImageUrl = "";
    }
 } else {
    console.log("=== No profile picture selected ===");
 }

 console.log("=== Sending to register API ===", { fullName, email, password, profileImageUrl });

  const response =  await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
    fullName,
    email,
    password,
    profileImageUrl
  });

  console.log("=== Register Response ===", response.data);

  const {token, user } = response.data;
  console.log("=== User from response ===", user);
  if(token) {
    localStorage.setItem("token", token );
    // Update user data with profile image URL
    const updatedUser = {
      ...user,
      profileImageUrl: profileImageUrl || user?.profileImageUrl || user?.ProfileImageUrl || ""
    };
    console.log("=== Updated User ===", updatedUser);
    updateUser(updatedUser);
    navigate("/dashboard");
  }
}catch (error) {
  if(error.response && error.response.data.message ) {
    setError(error.response.data.message)
  } else {
    setError("something went wrong. Please try again ")
  }
}

}

  return (

<AuthLayout>
  <div className=' lg-w[100%] h-auto md:h-full mt-10 md:mt-0 flex flex-col justify-center ' >
    <h3 className='text-xl font-semibold text-black ' >
    Create an Account
    </h3>
    <p className='text-xs text-slate-700 mt-1.25 mb-6  ' >join us today by entering ur details below</p>

  <form onSubmit={handleSignUp}>

  <ProfilePhotoSelector  image={profilePic}  setImage={setProfilePic} />


    <div className=' grid grid-cols-1 md:grid-cols-2 gap-4 '>
    <Input
    value={fullName}
    onChange={({ target }) =>  setFullName(target.value) }
    label="Full Name"
    placeholder="Enter Ur Name"
    type="text"
    />

      <Input
      value={email}
      onChange={({target}) => setEmail(target.value)}
      label="Email Address"
      placeholder='enter ur email'
      type="text"
        />
      <div className='col-span-2' >
      <Input
      value={password}
      onChange={({target}) => setPassword(target.value)}
      label="Password"
      placeholder='Min 8 Characters   '
      type="password"
      />

      </div>

    </div>


  {error && <p className='text-red-500 text-xs pb-2.5 '>{error}</p>}
      <button type='submit' className='btn-primary'>
      Sign Up
      </button>
        <p className= ' text-[13px] text-slate-800 mt-3 ' >
          Already have an account? {""}
          <Link className='font-medium text-primary underline ' to="/login" >Login</Link>
        </p>



  </form>

  </div>
</AuthLayout>

  )
}

export default SignUp
