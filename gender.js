import "./gender.css";
import { Link } from 'react-router-dom';
import React, { useState } from 'react';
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

export const Gender = () => {
  const [showMaleForm, setShowMaleForm] = useState(false);
  const [showFemaleForm, setShowFemaleForm] = useState(false);
  const [activeButton, setActiveButton] = useState(null);

  const handleMaleClick = () => {
    setShowMaleForm(!showMaleForm);
    setShowFemaleForm(false);
  };

  const handleFemaleClick = () => {
    setShowFemaleForm(!showFemaleForm);
    setShowMaleForm(false);
  };
  

  const handleButtonClick = (button) => {
    setActiveButton(activeButton === button ? null : button);
  }

  const submit = (e) => {
    e.preventDefault();
  }

  return(
    <>
  <h3>Gender Selection</h3>
  <div className="container">
  <button className="big-b" onClick={handleMaleClick}> Male </button>
  <button className="big-b" onClick={handleFemaleClick} > Female </button>
  </div>
  {showMaleForm && (
          <form onSubmit={(e) => submit(e)}>
            <div className="container">
            <button className="big" onClick={() => handleButtonClick('jacket')}>
          <img src={jacket} alt="Jacket" className="icon" />
          Jackets & Coats
          {activeButton === 'jacket' && (
            <div className="links">
              <a href="/resultSearchBy">Leather & Coat</a>
              <a href="/resultSearchBy">Wool & Coat</a>
              <a href="/resultSearchBy">Fleece & Coat</a>
            </div>
          )}
        </button>
        <button className="big" onClick={() => handleButtonClick('tshirt')}>
          <img src={tshirt} alt="T-shirt" className="icon" />
          T-shirts & Tanks
          {activeButton === 'tshirt' && (
            <div className="links">
              <a href="/resultSearchBy">Tanks</a>
              <a href="/resultSearchBy">Round</a>
              <a href="/resultSearchBy">Polo</a>
            </div>
          )}
        </button>
        <button className="big">
          <img src={pants} alt="Pants" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Pants</Link>
        </button>
        <button className="big">
          <img src={shirt} alt="Shirt" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Shirts</Link>
        </button>
        <button className="big">
          <img src={sweaters} alt="Sweaters" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Sweaters</Link>S
        </button>
        <button className="big">
          <img src={hoodies} alt="Hoodies" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Hoodies & Sweatshirts</Link>
        </button>
        <button className="big">
          <img src={jeans} alt="Jeans" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Jeans</Link>
        </button>
        <button className="big">
          <img src={shorts} alt="Shorts" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Shorts</Link>
        </button>
        </div>
          </form>
  )}
  
  {showFemaleForm && (
          <form onSubmit={(e) => submit(e)}>
            <div className="container2">
            <button className="bigg" onClick={() => handleButtonClick('jacket')}>
          <img src={jacket} alt="Jacket" className="icon" />
          Jackets & Coats
          {activeButton === 'jacket' && (
            <div className="links">
              <a href="/resultSearchBy">wool&pea Coats</a>
              <a href="/resultSearchBy">Quilted Lightweight</a>
              <a href="/resultSearchBy">Leather&Faux</a>
              <a href="/resultSearchBy">casual Jackets</a>
              <a href="/resultSearchBy">Denim Jackets</a>
              <a href="/resultSearchBy">Down Jackets&Parkas</a>
            </div>
          )}
          </button>
        <button className="bigg">
          <img src={sweaters} alt="Sweaters" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Sweaters</Link>
        </button>
        <button className="bigg">
          <img src={hoodies} alt="Hoodies" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Hoodies & Sweatshirts</Link>
        </button>
        <button className="Bigg" onClick={() => handleButtonClick('shirt')}>
          <img src={shirt} alt="shirt" className="icon" />
          Blouses
          {activeButton === 'shirt' && (
            <div className="links">
              <a href="/resultSearchBy">Tops</a>
              <a href="/resultSearchBy">Tees</a>
            </div>
          )}
        </button>
        <button className="bigg" onClick={() => handleButtonClick('dress')}>
          <img src={dress} alt="Dress" className="icon" />
          Dresses
          {activeButton === 'dress' && (
            <div className="links">
              <a href="/resultSearchBy">Evening Gowns</a>
              <a href="/resultSearchBy">Cocktail</a>
              <a href="/resultSearchBy">Party</a>
              <a href="/resultSearchBy">Wrap</a>
            </div>
          )}
        </button>
        <button className="bigg" onClick={() => handleButtonClick('jumpsuit')}>
          <img src={jumpsuit} alt="jumpsuit" className="icon" />
          Jumpsuits & Rompers
          {activeButton === 'jumpsuit' && (
            <div className="links">
              <a href="/resultSearchBy">Jumpsuits</a>
              <a href="/resultSearchBy">Rompers</a>
            </div>
          )}
        </button>
        <button className="bigg">
          <img src={skirt} alt="Skirt" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Skirt</Link>
        </button>
        <button className="bigg">
          <img src={pants} alt="Pants" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Pants</Link>
        </button>
        <button className="bigg">
          <img src={jeans} alt="Jeans" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Jeans</Link>
        </button>
        <button className="bigg">
          <img src={shorts} alt="Shorts" className="icon" />
          <Link to={"/resultSearchBy"} className="nav-link active">Shorts</Link>
        </button>
        </div>
      </form>
  )}

  </>
  );
};