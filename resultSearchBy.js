import "./resultSearchBy.css";
import { Link } from 'react-router-dom';
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { getAuthToken } from "../../services/auth";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import photo from "./unknown.jpeg"; 

export const ResultSearchBy = () => {
  const { token, user } = getAuthToken();

const [ResultSearchBy, setResultSearchBy] = useState({
  result: [],
  err: null,
  update: false,
});

const form = useRef({
  url: null,
});

useEffect(() => {
  axios.get("http://localhost:4000/api/image", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
    .then((response) => {
      setResultSearchBy({ ...ResultSearchBy, result: response.data, err: null })
    }).catch((err) => {
      setResultSearchBy({ ...ResultSearchBy, err: [{ msg: err.response.data.message }] });
    });
}, [ResultSearchBy.update]);

const error = () => {
  return (
    <div className="container">
      <div className="row">
        {ResultSearchBy.err.map((err, index) => {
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

const [showForm, setShowForm] = useState(false);

const handlePlusClick = () => {
  setShowForm(true);
};

const submit = (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("userId", user.id);
  if (form.current.url.files && form.current.url.files[0]) {
    formData.append("url", form.current.url.files[0]);
  }
  if (!form.current.url || !form.current.url.files || form.current.url.files.length === 0) {
    setResultSearchBy({ ...ResultSearchBy, err: [{ msg: "Please choose an image to upload." }] });
    return;
  }
  axios.post("http://localhost:4000/api/image", formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    }
  }).then(() => {
    setResultSearchBy({ ...ResultSearchBy, err: null, update: !ResultSearchBy.update });
    setShowForm(true);
  }).catch((err) => {
    setResultSearchBy({ ...ResultSearchBy, err: [{ msg: err.response.data.message }] });
  });
};

const handleDelete = (imageId) => {
  axios.delete(`http://localhost:4000/api/image/${imageId}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).then(() => {
    setResultSearchBy({ ...ResultSearchBy, result: ResultSearchBy.result.filter((image) => image.id !== imageId), err: null, update: !ResultSearchBy.update });
  }).catch((err) => {
    setResultSearchBy({ ...ResultSearchBy, err: [{ msg: err.response.data.message }] });
  });
};




  return (
    <>
      <h3>Result</h3>
      <div className="center">           
          <button className="click" onClick={handlePlusClick}>Click</button>
          </div>
          <div className="col-md-8 mb-5">
            {showForm && (
              <form onSubmit={(e) => submit(e)}>
                <p className="Ctext">Uploaded Images: ({ResultSearchBy.result.length})</p>
                <div className="mb-3">
                  <input
                    className="form-control"
                    id="url"
                    type="file"
                    ref={(val) => {
                      form.current.url = val;
                    }}
                  />
                </div>
                <div className="button-group">
                  <button className="uptn" type="submit">Upload</button>
                  <button className="sbtn" onClick={() => setShowForm(false)}>
                  <Link to={"/results"} className="nav-link active">Save</Link>
                  </button>
                </div>
              </form>
            )}
          </div>
          {ResultSearchBy.err && error()}
          <div className="slideshow-container">
            {ResultSearchBy.result.length > 0 ? (
              <Slide>
                {ResultSearchBy.result.map((image, index) => (
                  <div className="each-slide" key={index}>
                    <img src={image.url} alt={`slide-${index}`} />
                    {showForm && (
                    <button
                      onClick={() => handleDelete(image.id)}
                      className="btn-danger delbtn"
                    >                      
                      Delete
                    </button>
                    )}
                  </div>
                ))}
              </Slide>
            ) : (
              <div className="center">
              <img src={photo} alt="Placeholder" className="photo" />
              </div>
            )}
          </div>

    </>
  );
};