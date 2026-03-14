import React, { useEffect, useState } from "react";

function LocalUserList() {

 const [users,setUsers] = useState([]);
 const [loading,setLoading] = useState(true);
 const [error,setError] = useState("");

 useEffect(()=>{
  fetch("/users.json")
   .then(res=>{
     if(!res.ok){
       throw new Error("File not found");
     }
     return res.json();
   })
   .then(data=>{
     setUsers(data);
     setLoading(false);
   })
   .catch(()=>{
     setError("Error loading users");
     setLoading(false);
   });
 },[]);

 if(loading) return <p>Loading users...</p>;
 if(error) return <p>{error}</p>;

 return(
  <div>
   <h2>Local Users</h2>
   <ul>
    {users.map(user=>(
     <li key={user.id}>
       {user.name} | {user.email} | {user.phone}
     </li>
    ))}
   </ul>
  </div>
 );
}

export default LocalUserList;