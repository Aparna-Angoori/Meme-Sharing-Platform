import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import MemeApp from "./components/MemeApp";
import './App.css';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setLoggedIn(true);
  }, []);

  return (
    <div>
      {loggedIn ? (
        <MemeApp setLoggedIn={setLoggedIn} />
      ) : (
        <Login setLoggedIn={setLoggedIn} />
      )}
    </div>
  );
}

export default App;