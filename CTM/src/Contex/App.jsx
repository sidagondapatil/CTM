import React from "react";
import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import Taskmanagement from "./Pages/Taskmanagement";
import Protectedroute from "./Components/Protectedroute";

function App()
{
  return (<BrowserRouter>
    <Routes>
      <Route path="/login"
      element={<Login/>}/>

      <Route
      path="/dashboard"
      element={
        <Protectedroute>
          <Dashboard/>
        </Protectedroute>
      }
      />

      <Route
      path="/tasks"
      element={
        <Protectedroute>
          <Taskmanagement/>
        </Protectedroute>
      }
      />
    </Routes>
  </BrowserRouter>
  );
}

export default App;