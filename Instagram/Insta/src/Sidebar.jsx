import { useNavigate } from "react-router-dom";
const Sidebar = () => {
  const navigate = useNavigate();
  return (
    <div className="m-3 position-fixed">
      <div className="d-flex flex-column gap-3">
        <img className="logo  " src="/src/assets/Instagram_text.png" />
        <div>
          <i className="bi bi-house-fill"></i>Home
        </div>
        <div>
          <i className="bi bi-search"></i>Search
        </div>
        <div>
          <i className="bi bi-compass-fill"></i>Explore
        </div>
        <div>
          <i className="bi bi-play-btn"></i>Reels
        </div>
        <div>
          <i className="bi bi-chat-right-dots"></i>Message
        </div>
        <div>
          <i className="bi bi-heart"></i>Notifications
        </div>
        <div>
          <i className="bi bi-plus-square-dotted"></i>Create
        </div>
        <div onClick={()=>navigate("/profile")}>
          <i className="bi bi-person-circle"></i>Profile
        </div>
      </div>
      <div className="position-fixed bottom-0 d-flex flex-column gap-3 mb-3">
        <div>
          <i className="bi bi-threads"></i>Threads
        </div>
        <div>
          <i className="bi bi-list"></i>More
        </div>
      </div>
    </div>
  );
};
export default Sidebar;
