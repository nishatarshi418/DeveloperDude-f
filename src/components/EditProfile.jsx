// import React from 'react'
// import { useState } from 'react';
// import UserCard from './UserCard';
// import axios from 'axios';
// import { BASE_URL } from '../utils/constants';
// import { addUser } from '../utils/userSlice';
// import { useDispatch } from 'react-redux';

// const EditProfile = ({user}) => {
//      const [firstName , setFirstName] = useState(user.firstName);
//      const [lastName , setLastName] = useState(user.lastName);
//      const [age , setAge] = useState(user.age);
//      const [gender, setGender] = useState(user.gender);
//      const [about , setAbout] = useState(user.about);
//      const [photoUrl , setPhotoUrl] = useState(user.photoUrl);
//      const dispatch = useDispatch();
//      const [showToast , setShowToast] = useState(false);

//      const saveProfile = async() =>{
//         setError("");
//         try {
//             const res = await axios.patch(BASE_URL + "/profile/edit" ,
//                  {firstName,lastName,photoUrl,gender,age,about},
//                 {withCredentials:true});

//                 dispatch(addUser(res?.data?.data));
//                setShowToast(true);
//                const i =setTimeout(() => {
//                 setShowToast(false);
//                },3000);


            
//         } catch (err) {
//             setError(err.response.data);
            
//         }
//      }
   
//     const [error , setError] = useState("");
//   return (

//     <>
//     <div className='flex justify-center my-10'>

//     <div className='flex justify-center mx-10'>
//         <div className="h-screen w-screen flex items-center justify-center bg-base-200">
//       <div className="card bg-neutral w-96 shadow-xl">
//         <div className="card-body">
//           <h2 className="card-title justify-center">Edit Profile</h2>

//           {/* Email Field */}
//           <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">First Name</span>
//             </label>
//             <input
//               type="text"
//               value={firstName}
//               placeholder="Enter your firstName"
//               className="input input-bordered w-full"
//               onChange={(e)=>setFirstName(e.target.value)}
//             />
//           </div>

//           <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">Last Name</span>
//             </label>
//             <input
//               type="text"
//               value={lastName}
//               placeholder="Enter your lastName"
//               className="input input-bordered w-full"
//               onChange={(e)=>setLastName(e.target.value)}
//             />
//           </div>

//           <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">age</span>
//             </label>
//             <input
//               type="number"
//               value={age}
//               placeholder="Enter your age"
//               className="input input-bordered w-full"
//               onChange={(e)=>setAge(Number(e.target.value))}
//             />
//           </div>

//           <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">Gender</span>
//             </label>
//             <input
//               type="text"
//               value={gender}
//               placeholder="Enter your gender"
//               className="input input-bordered w-full"
//               onChange={(e)=>setGender(e.target.value)}
//             />
//           </div>

//           <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">About</span>
//             </label>
//             <input
//               type="text"
//               value={about}
//               placeholder="Enter your about"
//               className="input input-bordered w-full"
//               onChange={(e)=>setAbout(e.target.value)}
//             />
//           </div>

//            <div className="form-control w-full">
//             <label className="label">
//               <span className="label-text">PhotoUrl</span>
//             </label>
//             <input
//               type="text"
//               value={photoUrl}
//               placeholder="Enter your photoUrl"
//               className="input input-bordered w-full"
//               onChange={(e)=>setPhotoUrl(e.target.value)}
//             />
//           </div>

          

//           {/* Button */}
//           <p className='text-red-500'>{error}</p>
//           <div className="card-actions justify-center mt-4">
//             <button className="btn btn-secondary w-full" 
//             onClick={saveProfile}
            
//             >
//               Save Profile
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//     </div>


//     <UserCard user={{firstName,lastName,photoUrl,gender,age,about}}/>

  
//     </div>

//    { showToast &&  <div className="toast toast-top toast-start">
//   <div className="alert alert-info">
//     <span>New mail arrived.</span>
//   </div>
//   <div className="alert alert-success">
//     <span>Profile saved successfully.</span>
//   </div>
// </div>}
//     </>
   
//   )
// }

// export default EditProfile


import React, { useState, useEffect } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";

const EditProfile = ({ user }) => {
  const dispatch = useDispatch();

  // ✅ safe initial state (prevents uncontrolled warning)
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [about, setAbout] = useState(user.about);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);

  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);

  // ✅ sync form when user data loads
  useEffect(() => {
    if (user) {
      setFirstName(user.firstName || "");
      setLastName(user.lastName || "");
      setAge(user.age || "");
      setGender(user.gender || "");
      setAbout(user.about || "");
      setPhotoUrl(user.photoUrl || "");
    }
  }, [user]);

  // ✅ save profile
  const saveProfile = async () => {
    setError("");

    // basic validation
    if (!firstName || !lastName) {
      setError("First & Last name are required");
      return;
    }

    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        {
          firstName,
          lastName,
          photoUrl,
          gender,
          age: Number(age), // ✅ ensure number
          about,
        },
        { withCredentials: true }
      );

      dispatch(addUser(res.data.data));

      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);

    } catch (err) {
      setError(err.response?.data || "Update failed");
    }
  };

  return (
    <>
      <div className="flex justify-center my-10">

        {/* FORM */}
        <div className="h-screen flex items-center justify-center bg-base-200">
          <div className="card bg-neutral w-96 shadow-xl">
            <div className="card-body">
              <h2 className="card-title justify-center">Edit Profile</h2>

              {/* First Name */}
              <input
                type="text"
                value={firstName}
                placeholder="First Name"
                className="input input-bordered w-full my-2"
                onChange={(e) => setFirstName(e.target.value)}
              />

              {/* Last Name */}
              <input
                type="text"
                value={lastName}
                placeholder="Last Name"
                className="input input-bordered w-full my-2"
                onChange={(e) => setLastName(e.target.value)}
              />

              {/* Age */}
              <input
                type="number"
                value={age}
                placeholder="Age"
                className="input input-bordered w-full my-2"
                onChange={(e) => setAge(e.target.value)}
              />

              {/* Gender */}
              <input
                type="text"
                value={gender}
                placeholder="Gender"
                className="input input-bordered w-full my-2"
                onChange={(e) => setGender(e.target.value)}
              />

              {/* About */}
              <input
                type="text"
                value={about}
                placeholder="About"
                className="input input-bordered w-full my-2"
                onChange={(e) => setAbout(e.target.value)}
              />

              {/* Photo URL */}
              <input
                type="text"
                value={photoUrl}
                placeholder="Photo URL"
                className="input input-bordered w-full my-2"
                onChange={(e) => setPhotoUrl(e.target.value)}
              />

              {/* Error message */}
              {error && <p className="text-red-500 text-sm">{error}</p>}

              {/* Button */}
              <button
                className="btn btn-secondary w-full mt-4"
                onClick={saveProfile}
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>

        {/* LIVE PREVIEW */}
        <UserCard
          user={{ firstName, lastName, photoUrl, gender, age, about }}
        />
      </div>

      {/* Toast */}
      {showToast && (
        <div className="toast toast-top toast-start">
          <div className="alert alert-success">
            <span>Profile saved successfully.</span>
          </div>
        </div>
      )}
    </>
  );
};

export default EditProfile;
