import React from "react";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";

const App = () => {
  return(
    <div className='h-screen bg-black'>
      <div className="h-[90%] flex">
        <Sidebar />
      </div>
      <Player />
    </div>  
  );
};

export default App; 



// git remote add origin https://github.com/GopiRamesh-2003/Online-Music-Streaming-app.git
// git branch -M main
// git push -u origin main