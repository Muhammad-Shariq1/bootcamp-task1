import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayOut'
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/inputs/input';
import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axiosinstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/UserContext';

const Login = () => {

const [email,setEmail] = useState("");
const [password,setpasswod] = useState("");
const [error,setError] = useState(null);

const { updateUser } = useContext(UserContext)

const navigate = useNavigate();

//handle login form submit

const handleLogin =async (e) => {

  e.preventDefault();

  if(!validateEmail(email)) {
    setError("Please Enter a valid Email Address")
    return;
  }

  if(!password){
    setError("Please Enter ur Pasasword")
    return;
  }

  setError("");

  // login api call

   try {
    const responce = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{
      email,
      password,
    });
    const {token, user } = responce.data;
  if (token) {
    localStorage.setItem("token", token);
    // Update user data with profile image URL
    const updatedUser = {
      ...user,
      profileImageUrl: user?.profileImageUrl || user?.ProfileImageUrl || ""
    };
    updateUser(updatedUser);
    navigate("/dashboard");
  }
} catch (error) {
    if(error.response && error.response.data.message){
      setError(error.response.data.message);
    } else {
      setError("something went wrong, please try again.")
    }
  }
}
  return (
    <AuthLayout>

    <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center' >
    <h3 className='text-xl font-semibold text-black ' >Welcome Back</h3>
    <p className='text-xs text-slate-700 mt-1.25 mb-6 '>enter ur details to login </p>


    <form onSubmit={handleLogin} >
      <Input
      value={email}
      onChange={({target}) => setEmail(target.value)}
      label="Email Address"
      placeholder='enter ur email'
      type="text"
        />

      <Input
      value={password}
      onChange={({target}) => setpasswod(target.value)}
      label="Password"
      placeholder='Min 8 Characters   '
      type="password"
      />

      {error && <p className='text-red-500 text-xs pb-2.5 '>{error}</p>}
      <button type='submit' className='btn-primary'>
      Login
      </button>
        <p className= ' text-[13px] text-slate-800 mt-3 ' >
          Don't have an account? {""}
          <Link className='font-medium text-primary underline ' to="/Signup" >SignUp</Link>
        </p>
      </form>

    </div>

    </AuthLayout >

  );
};

export default Login
