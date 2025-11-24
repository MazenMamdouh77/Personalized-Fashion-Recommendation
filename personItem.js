import "./personItem.css";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { getAuthToken } from "../../services/auth";
import { Link } from 'react-router-dom';
import jacket from './jacket.png';
import pants from './trouser.png';
import tshirt from './rt-shirt-.webp';
import shirt from './shirt.jpg';
import jeans from './jeans.png';
import hoodies from './hoodie.png';
import shorts from './shorts.png';
import sweaters from './sweater.png';
import jumpsuit from './jumpsuit.png';
import skirt from './skirt.png';
import dress from './dress.png';

export const PersonItem = () => {
    const { token, user } = getAuthToken();
    const [userGender, setUserGender] = useState(""); // Assuming userGender can be "male" or "female"
    const [activeButton, setActiveButton] = useState();
    
    const handleButtonClick = (button) => {
    setActiveButton(activeButton === button ? null : button);
  };

  useEffect(() => {
    axios.get("http://localhost:4000/api/user", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then((response) => response.json())
      .then((data) => {
        setUserGender(data.gender);
      })
      .catch((error) => {
        console.error("Error fetching user data:", error);
      });
  }, []);

  return (
    <>
    <h3>Welcome {user.gender}</h3>
      <h3>Select An Item</h3>
      <div className="container">
      {user.gender === "Male" && (
        <>
        <button className="big" onClick={() => handleButtonClick('jacket')}>
          <img src={jacket} alt="Jacket" className="icon" />
          Jackets & Coats
          {activeButton === 'jacket' && (
            <div className="links">
              <a href="/results">Leather & Coat</a>
              <a href="/results">Wool & Coat</a>
              <a href="/results">Fleece & Coat</a>
            </div>
          )}
        </button>
        <button className="big" onClick={() => handleButtonClick('tshirt')}>
          <img src={tshirt} alt="T-shirt" className="icon" />
          T-shirts & Tanks
          {activeButton === 'tshirt' && (
            <div className="links">
              <a href="/results">Tanks</a>
              <a href="/results">Round</a>
              <a href="/results">Polo</a>
            </div>
          )}
        </button>
        <button className="big">
          <img src={pants} alt="Pants" className="icon" />
          <Link to={"/results"} className="nav-link active">Pants</Link>
        </button>
        <button className="big">
          <img src={shirt} alt="Shirt" className="icon" />
          <Link to={"/results"} className="nav-link active">Shirts</Link>
        </button>
        <button className="big">
          <img src={sweaters} alt="Sweaters" className="icon" />
          <Link to={"/results"} className="nav-link active">Sweaters</Link>S
        </button>
        <button className="big">
          <img src={hoodies} alt="Hoodies" className="icon" />
          <Link to={"/results"} className="nav-link active">Hoodies & Sweatshirts</Link>
        </button>
        <button className="big">
          <img src={jeans} alt="Jeans" className="icon" />
          <Link to={"/results"} className="nav-link active">Jeans</Link>
        </button>
        <button className="big">
          <img src={shorts} alt="Shorts" className="icon" />
          <Link to={"/results"} className="nav-link active">Shorts</Link>
        </button>
        </>
      )}
      </div>
      <div className="containerr2">
      {user.gender === "Female" && (
        <>
        <button className="Bigg" onClick={() => handleButtonClick('jacket')}>
          <img src={jacket} alt="Jacket" className="icon" />
          Jackets & Coats
          {activeButton === 'jacket' && (
            <div className="links">
              <a href="/results">Quilted Lightweight Jackets</a>
              <a href="/results">Leather & Faux Coats</a>
              <a href="/results">Down Jackets & Parkas</a>
              <a href="/results">Wool & Pea Coats</a>
              <a href="/results">Casual Jackets</a>
              <a href="/results">Denim Jackets</a>
            </div>
          )}
        </button>
        <button className="Bigg">
          <img src={sweaters} alt="Sweaters" className="icon" />
          <Link to={"/results"} className="nav-link active">Sweaters</Link>
        </button>
        <button className="Bigg">
          <img src={hoodies} alt="Hoodies" className="icon" />
          <Link to={"/results"} className="nav-link active">Hoodies & Sweatshirts</Link>
        </button>
        <button className="Bigg" onClick={() => handleButtonClick('shirt')}>
          <img src={shirt} alt="shirt" className="icon" />
          Blouses
          {activeButton === 'shirt' && (
            <div className="links">
              <a href="/results">Tops</a>
              <a href="/results">Tees</a>
            </div>
          )}
        </button>
        <button className="Bigg" onClick={() => handleButtonClick('dress')}>
          <img src={dress} alt="Dress" className="icon" />
          Dresses
          {activeButton === 'dress' && (
            <div className="links">
              <a href="/results">Evening Gowns</a>
              <a href="/results">Cocktail</a>
              <a href="/results">Party</a>
              <a href="/results">Wrap</a>
            </div>
          )}
        </button>
        <button className="Bigg" onClick={() => handleButtonClick('jumpsuit')}>
          <img src={jumpsuit} alt="jumpsuit" className="icon" />
          Jumpsuits & Rompers
          {activeButton === 'jumpsuit' && (
            <div className="links">
              <a href="/results">Jumpsuits</a>
              <a href="/results">Rompers</a>
            </div>
          )}
        </button>
        <button className="Bigg">
          <img src={skirt} alt="Skirt" className="icon" />
          <Link to={"/results"} className="nav-link active">Skirt</Link>
        </button>
        <button className="Bigg">
          <img src={pants} alt="Pants" className="icon" />
          <Link to={"/results"} className="nav-link active">Pants</Link>
        </button>
        <button className="Bigg">
          <img src={jeans} alt="Jeans" className="icon" />
          <Link to={"/results"} className="nav-link active">Jeans</Link>
        </button>
        <button className="Bigg">
          <img src={shorts} alt="Shorts" className="icon" />
          <Link to={"/results"} className="nav-link active">Shorts</Link>
        </button>
        </>
      )}
    </div>

    </>
  );
};
