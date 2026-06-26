import axios from "axios";
import { useEffect, useState } from "react";
import { Code } from "./App";

const Suggestion = () => {
  const [profile, setProfile] = useState();
  const [suggesstions, setSuggesstions] = useState([]);

  useEffect(() => {
    console.log("=======>");
    fetch("http://localhost:3000/profile")
      .then((response) => response.json())
      .then((data) => setProfile(data))
      .catch((error) => console.log(error));

    fetch("http://localhost:3000/suggesstion")
      .then((response) => response.json())
      .then((data) => setSuggesstions(data))
      .catch((error) => console.log(error));
  }, []);

  const handleFollow = (id, username) => {
    axios
      .post("http://localhost:3000/followers", { id: id, username: username })
      .then(alert("followed"))
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <Code />
      <div className="suggesstion w-75% m-4">
        {profile ? (
          <div className="d-flex">
            <img className="dp rounded-circle" src={profile.profile_pic} />
            <h5>{profile.username}</h5>
            <small className="ms-auto text-primary">Switch</small>
          </div>
        ) : (
          <p>loading</p>
        )}
        <div className="d-flex">
          <p>suggessted for you</p>
          <b className="ms-auto">See All</b>
        </div>

        {suggesstions.length > 0 ? (
          <div>
            {suggesstions.map((suggesstion) => (
              <div key={suggesstion.id}>
                <div className="d-flex">
                  <img
                    className="dp rounded-circle"
                    src={suggesstion.profile_pic}
                    alt="Profile_pic"
                  ></img>
                  <h5>{suggesstion.username}</h5>
                  <a
                    className="text-primary ms-auto"
                    onClick={() => {
                      handleFollow(suggesstion.id, suggesstion.username);
                    }}
                  >
                    Follow
                  </a>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>loading</div>
        )}
      </div>
    </div>
  );
};
export default Suggestion;
