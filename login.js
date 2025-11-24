import "./login.css";
import video from "./v5.mp4";
import { Link, useNavigate } from 'react-router-dom';
import { useRef, useState } from "react";
import axios from "axios";
import {jwtDecode} from "jwt-decode";
import { setAuthToken } from "../../services/auth";

export const Login = () => {
  const navigate = useNavigate();
  
  const [login, setLogin] = useState({
    err: null,
  });

const form = useRef({
  email:"",
  password:""
});

const error = () => {
  return (
    <div className="container">
      <div className="row">
        {login.err.map((err, index) => {
          return (
            <div key={index} className="col-sm-12 alert alert-danger" role="alert">
              {err.msg}
            </div>
          );
        })}
      </div>
    </div>
  );
};
                                  
const submit = (e) => {
  e.preventDefault();
  
  axios.post("http://localhost:4000/api/auth/login", {
      email: form.current.email.value,
      password: form.current.password.value,
    })
    .then((data) => {
      setLogin({...Login});
      const user = jwtDecode(data.data.token);
      console.log(user);
      setAuthToken(data.data.token);
      navigate('/profile');
    })
    .catch((errors) => {
      if (typeof errors.response.data.message === "string") {
        setLogin({ ...login, err: [{ msg: errors.response.data.message }] });
      } else {
        setLogin({ ...login, err: errors.response.data.message });
      }
    });
};


  return (
    <>
          
            <video className="myVideo" autoPlay muted loop src={video}/>
            <div className="space">
                <br/>
              <form className="form" onSubmit={(e) => submit(e)}>
                <div className="text-center h5">
                <h5 className="text-center h5">Login</h5>
                </div>
                  <input type="text" className="input" id="email" placeholder="Enter Email"  ref={(val)=>{
                      form.current.email = val;
                    }} />
                <br />
                <div className="form-group">
                  <input type="password" className="input" id="password" placeholder="Enter password"  ref={(val)=>{
                      form.current.password = val;
                    }}/>
                </div>
                <br />
                <button className="button" type="submit">Login</button>
                <p className="text-center pp">Don't have an account? <Link to={"/register"}>Sign up</Link></p>
              </form>
              <br/>
              <br/>   
		  </div>  
    </>
  );
};