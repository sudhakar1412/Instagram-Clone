import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Stories = () => {
  const [stories, setStories] = useState([]);

  const navigate = useNavigate();

  let tot = 0;

  useEffect(() => {
    fetch("http://localhost:3000/story")
      .then((response) => response.json())
      .then((data) => setStories(data))
      .catch((error) => console.log(error));
  }, []);
 
  return (
    <div className="story d-flex">
      <div className="d-none">{(tot = stories.length)}</div>

      {stories.length > 0 ? (
        stories.map((story) => (
          <div
            key={story.id}
            className="mx-1"
            onClick={() => {
              navigate(`/story/${story.id}/${tot}`);
            }}
          >
            <div className="gradient-border ">  
              <img
                src={story.user.profile_pic}
                className="story-dp rounded-circle"
              ></img>
            </div>
            <p className="text-truncate" style={{ width: "50px" }}>
              {story.user.username}
            </p>
          </div>
        ))
      ) : (
        <div>Loading</div>
      )}
    </div>
  );
};

export default Stories;
