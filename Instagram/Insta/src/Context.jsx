import { createContext } from "react";

export const datacontext = createContext();

const Mycontext = () => {
  const data = "document";
  return (
    <>
      <datacontext.Provider value={[data]}></datacontext.Provider>
    </>
  );
};
export default Mycontext;
