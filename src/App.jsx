import React from "react";
import { RouterProvider } from "react-router-dom";
import AuthContext from "./Context/AuthContext";
import { PlayerProvider } from "./Context/PlayerContext";
import { Mymap } from "./Routes/Map";

const App = () => {
  return (
    <AuthContext>
      <PlayerProvider>
        <RouterProvider router={Mymap} />
      </PlayerProvider>
    </AuthContext>
  );
};

export default App;
