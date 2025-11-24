import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAuthToken, removeAuthToken } from '../../services/auth';
import './header.css';
import "./fav.png"

export const AppHeader = () => {
  const navigate = useNavigate();
  const { token } = getAuthToken();
  return (
    <nav className="navbar navbar-expand-lg">
    <div className="contain">
      <div className="logo" >
        <p className='ppp'>Style Match Hub</p>
      </div>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
          {token &&
            <>
              <li className="bttn">
                <Link to={"/profile"} className="nav-link active">Profile</Link>
              </li>
            </>
          }
          {!token &&
            <>
              <li className="bttn">
                <Link to={"/login"} className="nav-link active">Login</Link>
              </li>
              <li className="bttn">
                <Link to={"/register"} className="nav-link active">Register</Link>
              </li>
            </>
          }
          {token &&
            <li style={{ cursor: "pointer" }} className="bttn" onClick={() => {
              removeAuthToken();
              navigate("/login");
            }}>
              <a className="nav-link active">Logout</a>
            </li>
          }
        </ul>
      </div>
    </div>
  </nav>
  );
}


