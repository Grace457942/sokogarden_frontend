import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
const SignIn = () => {
  // initializing hooks
  const[email,setEmail]=useState("")
  const[password,Setpassword]=useState("")

  // initializing other hooks
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  const navigate=useNavigate();


  // function to send to data
  const submit=async(e)=>{
    e.preventDefault()

    setLoading("plese wait")
    try {
      const data=new FormData()
      data.append("email",email)
      data.append("password",password)
      
      // calling our API
      const response=await axios.post("http://grace.alwaysdata.net/api/signin",data)
      setLoading("")
      // check if the response has user item
      if(response.data.user){
        // if user is found,store user details in local storage
        localStorage.setItem("user",JSON.stringify(response.data.user));
        setSuccess(response.data.message);

        // redirect to/getproducts component
        setTimeout(()=>{
          navigate("/");
        },2000)
      }
      else{
        // user not found ,show error message
        setError(response.data.message)
      }

      // reset my form
      setEmail("")
      Setpassword("")


      // if there was an error clear loading
    }catch (error) {
      setLoading("");
      setError(error.message)

    
  }
};

  return (
   
    <div>
      <div className='row justify-content-center mt-3'>
        <div className='card shadow col-md-6'>
          <form action=""onSubmit={submit}>
            <h1>SignIn</h1>

            <p className='text-warning'>{loading}</p>
            <p className='text-success'>{success}</p>
            <p className='text-danger'>{error}</p>


            <input type="email"placeholder='Email'className='form-control'required value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <br />
            <input type="password"placeholder='password'className='form-control'required value={password}onChange={(e)=>Setpassword(e.target.value)}  />
            <br />
            <input type="submit"value="signin"className='bg-success w-100 form-control'required />
            <br />
            <p>Dont have an account?<Link to='/SignUp'>signup</Link></p>





          </form>
          

        </div>


      </div>





    </div>
  )
}

export default SignIn