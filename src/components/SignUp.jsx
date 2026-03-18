import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const SignUp = () => {
  
  // initialize hooks
  const[username,setUsername]=useState("")
  const[email,setEmail]=useState("")
  const[phone,setPhone]=useState("")
  const[password,Setpassword]=useState("")
  // initialize other hooks-loadind,success,error
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  //functions to snd out data
  const submit=async(e)=>{
    e.preventDefault()

    setLoading("please wait....")
    try {

      const data=new FormData()
      data.append("username",username)
      data.append("email",email)
      data.append("phone",phone)
      data.append("password",password)

      // calling the api

      const response=await axios.post("http://grace.alwaysdata.net/api/signup",data)

      setLoading("")

      setSuccess(response.data.message)

      // reset your form
      setUsername("")
      setEmail("")
      setPhone("")
      Setpassword("")





    } catch (error) {
      setLoading("")
      setError(error.message)


      
    }



    

    





  }


  return (
    <div className='row justify-content-center mt-3'>
      <div className='card shadow col-md-6'>
       <form action="" onSubmit={submit}>
        <p className='text-warning'>{loading}</p>
        <p className='text-success'>{success}</p>
        <p className='text-danger'>{error}</p>



        <h1>signup</h1>
        {username}
        <input type="text"placeholder='enter your user name'className='form-control'required value={username} onChange={(e)=>setUsername(e.target.value)}/>
        
       {email}
        <br />
        <input type="email"placeholder='Enter your email'className='form-control'required value={email}onChange={(e)=>setEmail(e.target.value)} />
        <br />
        {phone}
        <input type="tel"placeholder='Enter your phone no'className='form-control'required value={phone} onChange={(e)=>setPhone(e.target.value)}/>
        <br />
        {password}
        <input type="pasword"placeholder='Enter your password'className='form-control'required  value={password}onChange={(e)=>Setpassword(e.target.value)}/> 
        <br />
        <input type="submit"value="SignUp" className='bg-success w-100 form-control text-white'/>
        <br />
        <p>already have an account? <Link to="/signin">signin</Link></p>



        </form>

      </div>
      
      




    </div>
  )
}

export default SignUp