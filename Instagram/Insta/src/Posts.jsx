import { useState, useEffect, useContext } from "react";

import { datacontext } from "./Context";
import { Nam } from "./App";
const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [name, setName] = useState("sudhakar");

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setPosts(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [name]);

  function handleLike(postId) {
    const clickedPost = posts.find((post) => {
      return post.id === postId;
    });
    console.log("like", clickedPost);

    const newLiked = !clickedPost.liked;

    console.log("unlike", newLiked);

    let newLikes;
    if (newLiked === true) {
      newLikes = clickedPost.likes + 1;
    } else {
      newLikes = clickedPost.likes - 1;
    }

    fetch("http://localhost:3000/posts/" + postId, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        liked: newLiked,
        likes: newLikes,
      }),
    })
      .then(() => {
        const updatedPosts = posts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              liked: newLiked,
              likes: newLikes,
            };
          }
          return post;
        });
        setPosts(updatedPosts);
      })
      .catch((error) => {
        console.log(error);
      });
  }
  const data = useContext(datacontext);
  console.log(data);

  return (
    <div className="d-flex justify-content-center">
      {/* <button onClick={() => setName("prakash")}>click</button> */}
      <Nam></Nam>
      {posts.length > 0 ? (
        <div className="my-3">
          {posts.map((post) => {
            return (
              <div key={post.id}>
                <div className="d-flex">
                  <img
                    className="dp rounded-circle"
                    src={post.user.profile_pic}
                    alt="profile pic"
                  />
                  <h5>{post.user.username}</h5>
                </div>
                <img className="image" src={post.image} alt="" />

                <div>
                  <i
                    className={`bi ${post.liked ? "bi-heart-fill text-danger" : "bi-heart"}`}
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      handleLike(post.id);
                    }}
                  ></i>
                  <i className="bi bi-chat"></i>
                  <i className="bi bi-send"></i>
                </div>
                <div>
                  <b>{post.likes} likes</b>
                </div>
                <p>{post.caption}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <div>No Posts</div>
      )}
    </div>
  );
};

export default Posts;
