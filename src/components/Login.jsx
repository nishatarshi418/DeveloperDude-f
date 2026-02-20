

// import React, { useState } from 'react';
// import axios from 'axios';
// import { useDispatch } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { addUser } from '../utils/userSlice';
// import { BASE_URL } from '../utils/constants';


// const Login = () => {

//   const [emailId , setEmailId] = useState("");
//   const [password , setPassword] = useState("");
//   const [firstName , setFirstName] = useState("");
//   const [lastName , setLastName] = useState("");
//   const [isLoginForm , setIsLoginForm] = useState(true);
//   const [error , setError] = useState("");
//   const dispatch = useDispatch();
//   const navigate = useNavigate();



//   // const handleLogin = async () =>{
//   //  try{ const res =  await axios.post("http://localhost:3000/login" , {
//   //     emailId,
//   //     password,
//   //   });
//   // }
//   // catch(err){
//   //   console.error(err);
//   // }
//   // };
  
//   const handleLogin = async () => {
    
//   try {
//     const res = await axios.post(
//        BASE_URL + "/login",
//       { emailId, password },
//       { withCredentials: true }   // ⭐ REQUIRED
//     );

//     console.log("LOGIN SUCCESS:", res.data);
//     dispatch(addUser(res.data));
//    return navigate("/");

//   } catch (err) {
//     setError(err?.response?.message || "something went wrong");
//     //console.error(err?.response?.message || "something went wrong");
//   }
// };

// const handleSignUp = async () =>{
//   try {

//     const res = axios.post(BASE_URL + "/signup",
//       {firstName,lastName,emailId,password},
//       {withCredentials:true,}
//     );

//     dispatch(addUser(res.data));
//     return navigate("/profile");

//   } catch (err) {
//     setError(err?.response?.message || "something went wrong");
    
//   }
// }

//   return (
//     <div className="h-screen w-screen flex items-center justify-center bg-base-200">
//       <div className="card bg-neutral w-96 shadow-xl">
//         <div className="card-body">
//           <h2 className="card-title justify-center">
//             {isLoginForm ? "Login🤪" : "SignUp🫩"}
//           </h2>

//           {  !isLoginForm  &&  <>
//           {/* firstname Field */}
//            <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">First Name</span>
//             </label>
//             <input
//               type="text"
//               value={firstName}
//               placeholder="Enter your first name"
//               className="input input-bordered w-full"
//               onChange={(e)=>setFirstName(e.target.value)}
//             />
//           </div>
//               {/* lastname Field */}

//            <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">Last Name</span>
//             </label>
//             <input
//               type="text"
//               value={lastName}
//               placeholder="Enter your last name"
//               className="input input-bordered w-full"
//               onChange={(e)=>setLastName(e.target.value)}
//             />
//           </div>

//           {/* Email Field */}
//           <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">Email</span>
//             </label>
//             <input
//               type="email"
//               value={emailId}
//               placeholder="Enter your email"
//               className="input input-bordered w-full"
//               onChange={(e)=>setEmailId(e.target.value)}
//             />
//           </div>
          
//            {/* Password Field */}
//           <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">Password</span>
//             </label>
//             <input
//               type="password"
//               value={password}
//               placeholder="Enter your password"
//               className="input input-bordered w-full"
//               onChange={(e)=>setPassword(e.target.value)}
//             />
//           </div>
          
//           </> }

//            {/* Email Field */}
//           <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">Email</span>
//             </label>
//             <input
//               type="email"
//               value={emailId}
//               placeholder="Enter your email"
//               className="input input-bordered w-full"
//               onChange={(e)=>setEmailId(e.target.value)}
//             />
//           </div>

//            {/* Password Field */}
//           <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">Password</span>
//             </label>
//             <input
//               type="password"
//               value={password}
//               placeholder="Enter your password"
//               className="input input-bordered w-full"
//               onChange={(e)=>setPassword(e.target.value)}
//             />
//           </div>
         

//           {/* Button */}
//           <p className='text-red-500'>{error}</p>
//           <div className="card-actions justify-center mt-4">
//             <button className="btn btn-secondary w-full" 
//             onClick={handleLogin}
//             >
//              {isLoginForm ? "Login": "SignUp"}
//             </button>
//           </div>

//            <p className='m-auto cursor-pointer py-2'
//             onClick={()=>setIsLoginForm((value) => !value)}>
//               {isLoginForm ? handleLogin : handleSignUp
//                ? "New user signup here😁"
//                 : "Existing user login here😏"}</p>

//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login

import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ LOGIN
  const handleLogin = async () => {
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { emailId, password },
        { withCredentials: true }
      );

      dispatch(addUser(res.data));
      navigate("/");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed ,please fill all requirements");
    }
  };

  // ✅ SIGNUP
  const handleSignUp = async () => {
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true }
      );

      dispatch(addUser(res.data));
      navigate("/profile");
    } catch (err) {
      setError(err?.response?.data?.message || "Signup failed ,please fill all requirements");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card bg-neutral w-96 shadow-xl">
        <div className="card-body">

          <h2 className="card-title justify-center text-2xl">
            {isLoginForm ? "Login 🤪" : "Sign Up 🫩"}
          </h2>

          {/* SIGNUP ONLY FIELDS */}
          {!isLoginForm && (
            <>
              <input
                type="text"
                placeholder="First Name"
                className="input input-bordered w-full mt-2"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />

              <input
                type="text"
                placeholder="Last Name"
                className="input input-bordered w-full mt-2"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </>
          )}

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full mt-2"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
          />

          {/* PASSWORD */}
          <input
            type="password"
            placeholder="Password"
            className="input input-bordered w-full mt-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* ERROR */}
          {error && (
            <p className="text-red-500 text-sm mt-1 text-center">{error}</p>
          )}

          {/* BUTTON */}
          <button
            className="btn btn-secondary w-full mt-4"
            onClick={isLoginForm ? handleLogin : handleSignUp}
          >
            {isLoginForm ? "Login" : "Sign Up"}
          </button>

          {/* TOGGLE */}
          <p
            className="text-center mt-3 cursor-pointer text-sm hover:underline"
            onClick={() => setIsLoginForm((prev) => !prev)}
          >
            {isLoginForm
              ? "New user? Sign up here 😁"
              : "Already have an account? Login 😏"}
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;

