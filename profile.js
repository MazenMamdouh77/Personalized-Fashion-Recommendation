import "./profile.css";
import { Link } from 'react-router-dom';
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { getAuthToken } from "../../services/auth";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import photo from "./unknown.jpeg"; 

export const Profile = () => {
  const { token, user } = getAuthToken();

  const [profile, setProfile] = useState({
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
        setProfile({ ...profile, result: response.data, err: null })
      }).catch((err) => {
        setProfile({ ...profile, err: [{ msg: err.response.data.message }] });
      });
  }, [profile.update]);

  const error = () => {
    return (
      <div className="container">
        <div className="row">
          {profile.err.map((err, index) => {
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
      setProfile({ ...profile, err: [{ msg: "Please choose an image to upload." }] });
      return;
    }
    axios.post("http://localhost:4000/api/image", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      }
    }).then(() => {
      setProfile({ ...profile, err: null, update: !profile.update });
      setShowForm(true);
    }).catch((err) => {
      setProfile({ ...profile, err: [{ msg: err.response.data.message }] });
    });
  };

  const handleDelete = (imageId) => {
    axios.delete(`http://localhost:4000/api/image/${imageId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(() => {
      setProfile({ ...profile, result: profile.result.filter((image) => image.id !== imageId), err: null, update: !profile.update });
    }).catch((err) => {
      setProfile({ ...profile, err: [{ msg: err.response.data.message }] });
    });
  };

  const [activeButton, setActiveButton] = useState(null);
  const handleButtonClick = (button) => {
    setActiveButton(activeButton === button ? null : button);
  };

  return (
    <>
    <div className="budy">
      <div className="cont">
        <div className="C">
          <br />
          <br />
          <button className="bton">
            <Link to={"/gender"} className="nav-link active">Search BY Item</Link>
          </button>
          <br />
          <button className="bton">
            <Link to={"/occasion"} className="nav-link active">Look For Occasion</Link>
          </button>
          <br />
          <button className="bg" onClick={() => handleButtonClick('Person')}>
            Recommendation
          {activeButton === 'Person' && (
          <div className="links">
            <a href="/personItem">One</a>
            <a href="/personItem">Two</a>
          </div>
        )}
          </button>
          <br />
          <button className="bton">
            <Link to={"/results"} className="nav-link active">Result</Link>
          </button>
        </div>
        <div className="upload row mt-4 box2">
          <div className="customize">
            <p>Customize Your Profile</p>
          </div>
          <div className="center">           
          <button className="click" onClick={handlePlusClick}>Edit</button>
          </div>
          <div className="col-md-8 mb-5">
            {showForm && (
              <form onSubmit={(e) => submit(e)}>
                <p className="Ctext">Uploaded Images: ({profile.result.length})</p>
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
                  <button className="uploadbtn" type="submit">Upload</button>
                  <button className="savebtn" onClick={() => setShowForm(false)}>Save</button>
                </div>
              </form>
            )}
          </div>
          {profile.err && error()}
          <div className="slideshow-container">
            {profile.result.length > 0 ? (
              <Slide>
                {profile.result.map((image, index) => (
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
        </div>
      </div>
      </div>
    </>
  );
};









/*  return (
    <>
    <body className="bgc">
    <div className="container mt-5">
      {profile.err !== null && error()}
      <h2 className="mb-4">Welcome {user.name}</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card mb-4">
            <div className="card-body">
              <h5 className="CT">Profile Information</h5>
              <p className="Ctext">Username : {user.name}</p>
              <p className="Ctext">Uploaded Images : ({profile.result.length})</p>          
            </div>
          </div>
        </div>
        <div className="col-md-8 mb-5">
          <form onSubmit={(e) => submit(e)}>
            <div className="mb-3">
              <label htmlFor="url" className="form-label">
                Upload new Image
              </label>
              <input
                className="form-control"
                id="url"
                type="file"
                ref={(val) => {
                  form.current.url = val;
                }}
              />
            </div>
            <button className="bton btn-success" type="submit">
              Upload
            </button>
          </form>
          <div className="row mt-4">
            {profile.result.map((image) => (
              <div key={image.id} className="col-md-4 mb-4">
                <div className="card">
                  <img 
                    src={image.url}
                    alt="your image"
                    className="card-img-top images"
                  />
                  <div className="card-body">
                    <button
                      onClick={() => {
                        axios
                          .delete(`http://localhost:4000/api/image/${image.id}`, {
                            headers: {
                              Authorization: `Bearer ${token}`,
                            },
                          })
                          .then(() => {
                            setProfile({
                              ...profile,
                              err: null,
                              update: !profile.update,
                            });
                          })
                          .catch((err) => {
                            setProfile({
                              ...profile,
                              err: [{ msg: err.response.data.message }],
                            });
                          });
                      }}
                      className="btn-danger delbtn"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    </body>
    </>
  );
 }
*/











//     <>
//       {profile.err !== null && error()}
//       <h3>Welcome {user.name}</h3>
//       <h3>uploaded images {profile.result.length} </h3>
//       <div>
//         <form onSubmit={(e)=>submit(e)}>
          
//             <label className="form-label">Upload new Image</label>
//             <input className="form-control form-control-lg" id="url" type="file"  ref={(val)=>{
//                       form.current.url = val;
//                     }}/>
//             <input className="btn btn-success" value="Upload" type="submit"/>
          
//         </form>
        
//       </div>
//       <div className='profile-main'>
//         {
//           profile.result.map((image) => {
//             return (<div key={image.id}  >
//               <img src={image.url} alt="your image" className="images" />
//               <br />
//               <button onClick={() => {
//                 axios.delete(`http://localhost:4000/api/image/${image.id}`, {
//                   headers: {
//                     Authorization: `Bearer ${token}`
//                   }
//                 })
//                   .then((response) => {
//                     setProfile({ ...profile, err: null, update:!profile.update })
//                   }).catch((err) => {
//                     setProfile({ ...profile, err: [{ msg: err.response.data.message }] });
//                   })
//               }} className="btn btn-danger">delete</button>
//             </div>)
//           })
//         }
//      </div>
//     </>