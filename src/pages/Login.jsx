import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const res = await API.post("/Login",{ email, password });
      alert(res.data.message || "Login successful");
      if (res.data.message === "Login successful") {
        localStorage.setItem("user",JSON.stringify(res.data));
        alert("login successful");
        navigate("/");
      } else {
        alert(res.data || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("something went worng");
    }
  };
  return (
            <div className='container mt-5'style ={{maxWidth: "500px"}}>
            <h2 className='text-center mb-4'> Login</h2>    
            <form onSubmit={handleSubmit}>
                <div className='mb-3'>
                    <label> Email address</label>
                    <input 
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    value = {email}
                    onChange= {(e) => setEmail(e.target.value)}
                    required
                    />
                </div>

                <div className='mb-3'>
                    <label>Password</label>
                    <input 
                    type="password"
                    className="form-control" 
                    placeholder='Enter password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                    Login
                </button>
            </form>

            </div>
  );
}

export default Login;












































































































// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom'

// function Login() {
//   const [email,setEmail] = useState("")
//   const [password,setPassword] = useState("")

//   const navigate = useNavigate();

//   const handleSubmit = async (e) =>{
//     e.preventDefault();
//   }

//   try{
//     const res = await API.post("/login",{email,password});
//     if(res.data.message === "Login successfull"){
//       // User data ko localstorage mai store karen 
//       localStorage.setItem("user",JSON.stringify(res.data))
//     }
//   }


//   return (
//       <div className="container py-5  " >
//       <div className="row justify-content-center bg-tertiary">
//         <div className="col-md-6">
//           <div className="card shadow rounded">
//             <div className="card bg-primary text-white text-center" >
//             <h2 className="mb-0">Login</h2>
//             </div>
//             <div className="card-body">

//                   <div class="mb-3">
//                         <label for="email" class="form-label">Email address</label>
//                         <input type="text" class="form-control" id="email" placeholder="Enter your email" required />
//                        <div class="invalid-feedback">Please enter your email</div>
           
//                    </div>
//                    <div class="mb-3">
//                         <label for="password" class="form-label">Password</label>
//                         <input type="text" class="form-control" id="password" placeholder="Enter your password" required />
//                        <div class="invalid-feedback">Password must be at least 6 characters long.</div>
           
//                    </div>

//                     <div className="d-grid justify-content-center" >
//                         <button type="submit" class="btn btn-primary w-10" style={{width:"100px"}}>Login</button>
//                    </div>







//                 </div>

//           </div>
//         </div>
//       </div>
//      </div>

//   )
// }

// export default Login
