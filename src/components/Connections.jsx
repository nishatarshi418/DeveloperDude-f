// import React, { useEffect } from 'react'
// import { BASE_URL } from '../utils/constant'
// import { useDispatch, useSelector } from 'react-redux'
// import { addConnections } from '../utils/connectionSlice';
// import axios from "axios";


// const Connections = () => {
//   const connections = useSelector((store) => store.connections);
//     const dispatch = useDispatch();

//     const fetchConnections = async () =>{
//         try {

//             const res = await axios.get(BASE_URL + "/user/connections",
//                 {withCredentials:true,}
//             );

//           dispatch(addConnections(res.data.data));
            
//         } catch (err) {
            
//         }
//     };

//     useEffect(() =>{
//       fetchConnections();
//     },[]);

//     if(!Connections) return;
//     if(connections.length === 0)
//       return <h1>No Connection Found</h1>;

//   return (
//     <div ke className='text-center my-18'>
//         <h1 className='text-bold text-white text-3xl'>Connections</h1>

//         {connections.map((connection) => {
//         const {_id,firstName, lastName,photoUrl,age,gender,about} = connection;

//         return (

//         <div key={_id} className='flex m-4 p-4 border rounded-lg bg-base-400 w-1/2 mx-auto'> 
//         <div> <img src={photoUrl} alt="photo" className='w-20 h-20 rounded-full' /></div>
//         <div className='text-left mx-4'>
//           <h2 className='font-bold text-xl'>{firstName + "" + lastName}</h2>
//         { age && gender && <p>{age +""+ gender}</p> }
//           <p>{about}</p>
//         </div>
         
         

//         </div>
//         )
//         }
//          )}
//     </div>
//   )
// }

// export default Connections;


import React, { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();

  const fetchConnections = async () => {
    try {
      const res = await axios.get(
        BASE_URL + "/user/connections",
        { withCredentials: true }
      );

      dispatch(addConnections(res.data.data || []));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  // If no connections exist
  if (!connections || connections.length === 0) {
    return (
      <h1 className="text-center text-2xl my-10">
        No Connections Found
      </h1>
    );
  }

  return (
    <div className="text-center my-10">
      <h1 className="font-bold text-white text-3xl mb-6">
        Connections
      </h1>

      {connections.map((connection) => {
        const { _id, firstName, lastName, photoUrl, age, gender, about } = connection;

        return (
          <div
            key={_id}
            className="flex m-4 p-4 border rounded-lg bg-base-300 w-1/2 mx-auto"
          >
            <img
              src={photoUrl}
              alt="user"
              className="w-20 h-20 rounded-full"
            />

            <div className="text-left mx-4">
              <h2 className="font-bold text-xl">
                {firstName + " " + lastName}
              </h2>

              {age && gender && (
                <p>
                  {age} {gender}
                </p>
              )}

              <p>{about}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Connections;