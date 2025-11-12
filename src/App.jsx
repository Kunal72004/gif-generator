import React from "react";
import Generate from "./Components/Generate";
import Gif from "./Components/Gif";




const App = () => {

  

 

  return (
    <div className="w-[98.8vw] min-h-[100vh] bg-blue-800 ">
      <div className="pt-5 w-full h-full" >
        <h1 className="w-10/12 text-2xl bg-yellow-200 mx-auto rounded-lg text-center underline font-bold py-3 ">
          RANDOM GIF
        </h1>
        <div className="flex flex-col w-1/2 gap-7 mx-auto mt-5"> 
          <Generate />
          <Gif />
        </div>
      </div>
    </div>
  );
};

export default App;
