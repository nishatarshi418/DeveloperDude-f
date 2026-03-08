// import React, { useState } from 'react'
// import UserCard from './UserCard';
// import axios from 'axios';
// import { useDispatch } from 'react-redux';
// import { addUser } from '../utils/userSlice';
// import { useSelector } from "react-redux";

// const EditProfile = ({user}) => {

//     const [firstName, setFirstName] = useState(user.firstName);
//     const [lastName, setLastName] = useState(user.lastName);
//     const [age, setAge] = useState(user.age || "");
//     const [gender, setGender] = useState(user.gender || "");
//     const [about, setAbout] = useState(user.about || "");
//     const [photoUrl, setPhotoUrl] = useState(user.photoUrl);

//     const [error, setError] = useState("");
//     const user = useSelector((store) => store.user);
//     const dispatch = useDispatch();
//     const [showToast,setShowToast] = useState("");

//     const saveProfile = async () =>{
//         setError("");

//         try {

//             const res = axios.patch(BASE_URL + "/profile/edit", 
//             {firstName,lastName,photoUrl,age,gender,about,},
//             {withCredentials:true,});

//             dispatch(addUser(res?.data?.data));
//             setShowToast(true);
//             const i = setTimeout(()=>{
//                 setShowToast(false);
//             },3000)
            
//         } catch (err) {
//             setError(err.response.data);
            
//         }
//     }

//   return (

//     <>

//      <div className='flex justify-center my-15'>
    
//     <div className="flex justify-center mx-15">
//       <div className="card  bg-neutral-900  w-96 shadow-sm">
//         <div className="card-body">
//           <h2 className="card-title justify-center font-bold">Edit Profile now</h2>
//           <div>
//             <fieldset className="fieldset">
//               <legend className="fieldset-legend">Firstname</legend>
//               <input
//                 type="text"
//                 value={firstName}
//                 className="input"
//                 placeholder="enter your firstname"
//                 onChange={(e) => setFirstName(e.target.value)}
//               />
//             </fieldset>

//             <fieldset className="fieldset ">
//               <legend className="fieldset-legend"> Lastname</legend>
//               <input
//                 type="text"
//                 value={lastName}
//                 className="input"
//                 placeholder="enter your lastname"
//                 onChange={(e) => setLastName(e.target.value)}
//               />
//             </fieldset>

//             <fieldset className="fieldset ">
//               <legend className="fieldset-legend"> Lastname</legend>
//               <input
//                 type="text"
//                 value={lastName}
//                 className="input"
//                 placeholder="enter your lastname"
//                 onChange={(e) => setLastName(e.target.value)}
//               />
//             </fieldset>

//             <fieldset className="fieldset ">
//               <legend className="fieldset-legend"> Age</legend>
//               <input
//                 type="text"
//                 value={age}
//                 className="input"
//                 placeholder="enter your age"
//                 onChange={(e) => setAge(e.target.value)}
//               />
//             </fieldset>

//             <fieldset className="fieldset ">
//               <legend className="fieldset-legend">gender</legend>
//               <input
//                 type="text"
//                 value={gender}
//                 className="input"
//                 placeholder="enter your gender"
//                 onChange={(e) => setGender(e.target.value)}
//               />
//             </fieldset>

//             <fieldset className="fieldset ">
//               <legend className="fieldset-legend">About</legend>
//               <input
//                 type="text"
//                 value={about}
//                 className="input"
//                 placeholder="enter your about"
//                 onChange={(e) => setAbout(e.target.value)}
//               />
//             </fieldset>

//               <fieldset className="fieldset ">
//               <legend className="fieldset-legend">Photourl</legend>
//               <input
//                 type="text"
//                 value={photoUrl}
//                 className="input"
//                 placeholder="enter your photourl"
//                 onChange={(e) => setPhotoUrl(e.target.value)}
//               />
//             </fieldset>
//           </div>

//           <p className="text-red-600">{error}</p>
//           <div className="card-actions justify-center m-2">
//             <button className="btn btn-secondary" onClick={saveProfile} >
//             save profile
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>

//     <UserCard user = {{firstName,lastName,photoUrl,age,gender,about}}/>
//     </div>

//    { showToast && <div className="toast toast-top toast-start">
 
//   <div className="alert alert-success">
//     <span>Profile saved successfully.</span>
//   </div>
// </div>}

//     </>

   
    
//   )
// }

// export default EditProfile


import React, { useState } from "react";
import UserCard from "./UserCard";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constant";

const EditProfile = ({ user }) => {

  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [age, setAge] = useState(user?.age || "");
  const [gender, setGender] = useState(user?.gender || "");
  const [about, setAbout] = useState(user?.about || "");
  const [photoUrl, setPhotoUrl] = useState(user?.photoUrl || "");

  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);

  const dispatch = useDispatch();

  const saveProfile = async () => {
    setError("");

    try {
      const res = await axios.patch(
        BASE_URL + "/profile/edit",
        { firstName, lastName, photoUrl, age, gender, about },
        { withCredentials: true }
      );

      dispatch(addUser(res.data.data));

      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 3000);

    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    }
  };

  return (
    <>
      <div className="flex justify-center my-15">

        <div className="flex justify-center mx-15">
          <div className="card bg-neutral-900 w-96 shadow-sm">
            <div className="card-body">

              <h2 className="card-title justify-center font-bold">
                Edit Profile
              </h2>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">First Name</legend>
                <input
                  type="text"
                  value={firstName}
                  className="input"
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Last Name</legend>
                <input
                  type="text"
                  value={lastName}
                  className="input"
                  onChange={(e) => setLastName(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Age</legend>
                <input
                  type="text"
                  value={age}
                  className="input"
                  onChange={(e) => setAge(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Gender</legend>
                <input
                  type="text"
                  value={gender}
                  className="input"
                  onChange={(e) => setGender(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">About</legend>
                <input
                  type="text"
                  value={about}
                  className="input"
                  onChange={(e) => setAbout(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Photo URL</legend>
                <input
                  type="text"
                  value={photoUrl}
                  className="input"
                  onChange={(e) => setPhotoUrl(e.target.value)}
                />
              </fieldset>

              <p className="text-red-600">{error}</p>

              <div className="card-actions justify-center m-2">
                <button className="btn btn-secondary" onClick={saveProfile}>
                  Save Profile
                </button>
              </div>

            </div>
          </div>
        </div>

        <UserCard user={{ firstName, lastName, photoUrl, age, gender, about }} />

      </div>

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