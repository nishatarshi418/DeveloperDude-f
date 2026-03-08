// import React from 'react'
// import EditProfile from './EditProfile'
// import { useSelector } from 'react-redux'

// const Profile = () => {
//   const user = useSelector((store) => store.user);
//   return (
//     <div>
//       <EditProfile user={user}/>
//     </div>
//   )
// }

// export default Profile

import React from "react";
import EditProfile from "./EditProfile";
import { useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((store) => store.user);

  if (!user) return <h1 className="text-center my-10">Loading...</h1>;

  return (
    <div>
      <EditProfile user={user} />
    </div>
  );
};

export default Profile;