import React,{useEffect,useState} from "react";
import axios from "axios";

function FakePostList(){

 const [posts,setPosts] = useState([]);
 const [filter,setFilter] = useState("");

 const loadPosts = ()=>{
  axios.get("https://dummyjson.com/posts")
   .then(res=>{
    setPosts(res.data.posts);
   });
 };

 useEffect(()=>{
  loadPosts();
 },[]);

 const filteredPosts = posts.filter(post =>
   post.userId.toString().includes(filter)
 );

 return(
  <div>

   <h2>Fake API Posts</h2>

   <button onClick={loadPosts}>Refresh</button>

   <br/><br/>

   <select onChange={(e)=>setFilter(e.target.value)}>
    <option value="">All Users</option>
    <option value="1">User 1</option>
    <option value="2">User 2</option>
    <option value="3">User 3</option>
   </select>

   {filteredPosts.map(post=>(
    <div key={post.id} style={{border:"1px solid gray",margin:"10px",padding:"10px"}}>
     <h4>{post.title}</h4>
     <p>{post.body}</p>
     <p>User ID: {post.userId}</p>
    </div>
   ))}

  </div>
 );
}

export default FakePostList;