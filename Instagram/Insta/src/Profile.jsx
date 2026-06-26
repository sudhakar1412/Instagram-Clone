import axios from "axios";
import { useState, useEffect } from "react";
// import Nam from "./App";
const Profile = () => {
  const [profile, setProfile] = useState(null);

  const [followers, setFollowers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/profile")
      .then((data) => {
        setProfile(data.data);
        console.log(data.data);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get("http://localhost:3000/followers")
      .then((data) => {
        setFollowers(data.data);
        console.log(data.data);
      })
      .catch((error) => console.log(error));
  }, []);

  function HandleOnChange(e) {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    console.log(e);
  }

  const handleUpdate = () => {
    axios
      .put("http://localhost:3000/profile", profile)
      .then(console.log("update"))
      .catch((error) => console.log(error));
  };

  const handleUnfollow = (id) => {
    axios
      .delete(`http://localhost:3000/followers/${id}`)
      .then(() => {
        // Remove the unfollowed user from state
        setFollowers((prev) => prev.filter((follower) => follower.id !== id));
        alert("Unfollowed!");
      })
      .catch((error) => console.log(error));
  };
  return (
    <div className="m-5">
      {profile ? (
        <div>
          <img
            src={profile.profile_pic}
            className="profile rounded-circle"
          ></img>
          <h5>{profile.username}</h5>
          

          <input
            type="text"
            name="username"
            value={profile.username}
            className="form-control my-4"
            onChange={HandleOnChange}
          />
          <input
            type="text"
            name="profile_pic"
            value={profile.profile_pic}
            className="form-control"
            onChange={HandleOnChange}
          />

          <button onClick={handleUpdate} className="btn btn-primary my-4">
            Update
          </button>
        </div>
      ) : (
        <div>Loading</div>
      )}

      <h2>Followers</h2>

      {followers ? (
        followers.map((follower) => (
          <div key={follower.id}>
            {follower.username}
            <button
              onClick={() => {
                handleUnfollow(follower.id);
              }}
              className="btn btn-primary mx-5 my-1"
            >
              UnFollow
            </button>
          </div>
        ))
      ) : (
        <div>loading</div>
      )}
    </div>
  );
};
export default Profile;
