import React, { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constant";

const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm,setIsLoginForm] = useState();
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );

      dispatch(addUser(res.data));
      return navigate("/feed");
    } catch (err) {
      setError(err?.response?.data || "something went wrong");
    }
  };

  const handleSignUp =  async () =>{

    try {

      const res =await axios.post(BASE_URL + "/signup" ,
      {firstName,lastName,emailId,password} ,
      {withCredentials:true,});

      dispatch(addUser(res.data.data));
      return navigate("/profile");
      
    } catch (err) {
      setError(err?.response?.data || "something went wrong");
      
    }

  };


  return (
    <div className="flex justify-center my-20">
      <div className="card  bg-neutral-900  w-96 shadow-sm">
        <div className="card-body">
           <h2 className="card-title justify-center font-bold">{isLoginForm ? "Login😍😃" : "SignUp☺️🤗"}</h2> 
          <div>

             {!isLoginForm && (
              <>
             <fieldset className="fieldset">
              <legend className="fieldset-legend">First Name</legend>
              <input
                type="text"
                value={firstName}
                className="input"
                placeholder="enter your first name"
                onChange={(e) => setFirstName(e.target.value)}
              />
            </fieldset>

             <fieldset className="fieldset">
              <legend className="fieldset-legend">Last Name</legend>
              <input
                type="text"
                value={lastName}
                className="input"
                placeholder="enter your last name"
                onChange={(e) => setLastName(e.target.value)}
              />
            </fieldset>
             </>) }
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Email Id</legend>
              <input
                type="email"
                value={emailId}
                className="input"
                placeholder="enter your email id"
                onChange={(e) => setEmailId(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset ">
              <legend className="fieldset-legend"> Password</legend>
              <input
                type="text"
                value={password}
                className="input"
                placeholder="enter your password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </fieldset>
          </div>

          <p className="text-red-600">{error}</p>
          <div className="card-actions justify-center m-2 py-2">
            <button className="btn btn-secondary" onClick={handleLogin}>
             { isLoginForm ?" Login Now" : "SignUp Now"}
            </button>
          </div>

          <p className="text-green-700 text-center cursor-pointer" onClick={()=>setIsLoginForm((value) => !value)}>
          {isLoginForm
           ? "New user ? SignUp here" 
           : "Existing User ? Login here"}</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
