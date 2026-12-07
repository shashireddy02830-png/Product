import { usestate, useEffect } from "react";
import "./App.css";

function App() {
   const [users, setusers] = usestate([]);
useEffect (() => {
   fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(setusers)
});
return (
  <div classname ="container">
    <h1>Student Portal</h1>
    <h2>Student Information</h2>

  {users.map (u => (
     <div classname="users-card" key ={u.id}>
      <h3>{u.name}</h3>
      <p>E-mail:{u.email}</p>
      <p>City:{u.address.city}</p>
      </div>
  ))
  }
  </div>
);
}
export default app