import "./style.css";
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import { Link } from 'react-router-dom';


export const Occasion = () => {
  const [activeButton, setActiveButton] = useState();
  const handleButtonClick = (button) => {
  setActiveButton(activeButton === button ? null : button);
};

const { token, user } = getAuthToken();

  const [Gender, setGender] = useState({
    result: [],
    err: null,
    update: false,
  });

  const form = useRef({
    url: null,
  });

  useEffect(() => {
    axios.get("http://localhost:4000/api/user", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((response) => {
        setGender({ ...Gender, result: response.data, err: null })
      }).catch((err) => {
        setGender({ ...Gender, err: [{ msg: err.response.data.message }] });
      });
  }, [Gender.update]);

  const error = () => {
    return (
      <div className="container">
        <div className="row">
          {Gender.err.map((err, index) => {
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


  const [showForm, setShowForm] = useState(true);
  const submit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("user gender", user.gender);
    axios.post("http://localhost:4000/api/user", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      }
    }).then(() => {
      setGender({ ...Gender, err: null, update: !Gender.update });
      setShowForm(true);
    }).catch((err) => {
      setGender({ ...Gender, err: [{ msg: err.response.data.message }] });
    });
  };

  




  return (
    <>
    <h3>welcom {user.gender}</h3>
    <div className="tank">
      <h3>Look For Occasion</h3>

      {(user.gender == "Male") ? (
  <>
    <button className="big-button1" onClick={() => handleButtonClick('Formal')}>
      Formal
      {activeButton === 'Formal' && (
        <div className="links">
          <a href="/results">Blazer</a>
          <a href="/results">Suit</a>
        </div>
      )}
    </button> 
    <button className="big-button1" onClick={() => handleButtonClick('Party')}>
      Party
      {activeButton === 'Party' && (
        <div className="links">
          <a href="/results">Blazer</a>
          <a href="/results">Suit</a>
          <a href="/results">Dress shirts</a>
          <a href="/results">Dress Pants</a>
        </div>
      )}
    </button> 
    <button className="big-button1" onClick={() => handleButtonClick('Beach')}>
      Beach
      {activeButton === 'Beach' && (
        <div className="links">
          <a href="/results">Beach Shorts</a>
          <a href="/results">Board Shorts</a>
          <a href="/results">Chino Shorts</a>
          <a href="/results">Long-sleeve shirts</a>
          <a href="/results">Swim trunks</a>
          <a href="/results">Tank Tops</a>
          <a href="/results">T-shirts</a>
        </div>
      )}
    </button> 
    <button className="big-button1" onClick={() => handleButtonClick('Sport')}>
      Sport
      {activeButton === 'Sport' && (
        <div className="links">
          <a href="/results">Base Layers & Compression</a>
          <a href="/results">Activewear Sets</a>
        </div>
      )}
    </button>
  </>
) : (
  <>
    <button className="big-button1" onClick={() => handleButtonClick('Formal')}>
      Formal
      {activeButton === 'Formal' && (
        <div className="links">
          <a href="/results">Blazer</a>
          <a href="/results">Suit</a>
          <a href="/results">Dress</a>
        </div>
      )}
    </button> 
    <button className="big-button1" onClick={() => handleButtonClick('Party')}>
      Party
      {activeButton === 'Party' && (
        <div className="links">
          <a href="/results">Fur Jacket</a>
          <a href="/results">Vest Jacket</a>
          <a href="/results">Jeans Jacket</a>
          <a href="/results">Leather Jacket</a>
          <a href="/results">Crop Top Shirts</a>
        </div>
      )}
    </button> 
    <button className="big-button1" onClick={() => handleButtonClick('Beach')}>
      Beach
      {activeButton === 'Beach' && (
        <div className="links">
          <a href="/results">Beach Shorts</a>
          <a href="/results">Board Shorts</a>
          <a href="/results">Chino Shorts</a>
          <a href="/results">Long-sleeve shirts</a>
          <a href="/results">Swim trunks</a>
          <a href="/results">Tank Tops</a>
          <a href="/results">T-shirts</a>
        </div>
      )}
    </button> 
    <button className="big-button1" onClick={() => handleButtonClick('Sport')}>
      Sport
      {activeButton === 'Sport' && (
        <div className="links">
          <a href="/results">Base Layers & Compression</a>
          <a href="/results">Activewear Sets</a>
        </div>
      )}
    </button>
  </>
)}

      
    </div>
    </>
  );
};




/* 

<button className="bt">
            <Link to="/results" className="nav-link active">Blazer</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Suit</Link>
          </button>




<button className="bt">
            <Link to="/results" className="nav-link active">Base Layers & Compression</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Activewear Sets</Link>
          </button>

      
          <button className="bt">
            <Link to="/results" className="nav-link active">Blazer</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Suit</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Dress shirts</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Dress Pants</Link>
          </button>




 <div>
      
          <button className="bt">
            <Link to="/results" className="nav-link active">Beach shorts</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Board shorts</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Chino Shorts</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Long-sleeve shirts</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Swim trunks</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">Tank Tops</Link>
          </button>
          <button className="bt">
            <Link to="/results" className="nav-link active">T-shirts</Link>
          </button>
      </div>

********************************* */

