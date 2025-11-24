import "./register.css";
import { Link, useNavigate } from 'react-router-dom';
import { useRef, useState } from "react";
import axios from "axios";
import video from "./v4.mp4";

 
export const Register = () => {

  const navigate = useNavigate(); 

  const [register, setRegister] = useState({
    err: null,
  });

  const form = useRef({
    name:"",
    email:"",
    password:"",
    gender:""
  });


  const submit = (e)=>{
    e.preventDefault();
    setRegister({ ...register});
    axios.post("http://localhost:4000/api/auth/register",{
      name:form.current.name.value,
      email:form.current.email.value,
      password:form.current.password.value,
      gender:form.current.gender.value,
    }).then(()=>{
      setRegister({ ...register});
      navigate('/login');
    }).catch((errors) => {
      setRegister({ ...register, err: errors.response.data.message });
    });
  }

  const error = () => {
    return (
      <div className="container">
        <div className="row">
          {register.err.map((err, index) => {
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

  return (
    <>
    <video className="myVideo" autoPlay muted loop src={video}/>

      <div style={{ marginTop: '50px' }}>
            <div className="from">
                <h5 className="h5">Register</h5>
                <form  onSubmit={(e)=>submit(e)}>
                    <input type="text" className="form-control input" id="name" placeholder="Enter Your Name"  ref={(val)=>{
                      form.current.name = val;
                    }} />
                  <br />
                    <input type="text" className="form-control input" id="email" placeholder="Enter Email"  ref={(val)=>{
                      form.current.email = val;
                    }}/>
                  <br />
                    <input type="password" className="form-control input" id="password" placeholder="Enter password"  ref={(val)=>{
                      form.current.password = val;
                    }}/>
                  <br />
                  <div className="buttons">
                    <input type="radio" id="male" name="gender" value="Male" onChange={(e) => { form.current.gender = e.target }} />
                    <label className="f" htmlFor="male">Male</label><br />
                    <input type="radio" id="female" name="gender" value="Female" onChange={(e) => { form.current.gender = e.target }} />
                    <label className="f" htmlFor="female">Female</label><br></br>
                  </div>
                  <br />
                  <button type="submit" className="button">Register</button>
                  
                <p className="pp">have an account? <Link to={"/login"}>Sign in</Link></p>
                </form>
                <br />
              </div>
            </div>
    </>
  );
};