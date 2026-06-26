import react from "react";
import Sidebar from "./Sidebar";
import Feeds from "./Feed";
import Suggestion from "./Suggestion";

const App = () => {
  return (
    <div className="d-flex vh-100 ">
      <div className="w-20">
        <Sidebar />
      </div>
      <div className="w-50">
        <Feeds />
      </div>

      <div className="w-30">
        <Suggestion />
      </div>
    </div>
  );
};
const Nam = () => {
  return (
    <>
      <h1>gdfgds</h1>
    </>
  );
};

const Code = () => {
  return (
    <>
      <h4>ramaesh</h4>
    </>
  );
};
export { Nam, Code };

export default App;
