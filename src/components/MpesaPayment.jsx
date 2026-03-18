import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const MpesaPayment = () => {
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  const[phone,SetPhone]=useState("")

  // reciving the passed data  from get products
  const{product}=useLocation().state || {}

  const submit=async(e)=>{
e.preventDefault()
setLoading("please wait....")

  
try {
   const data=new FormData
   data.append("amount",product.product_cost)
   data.append("phone",phone)


   // calling our API
  
    const response=await axios.get("http://grace.alwaysdata.net/api/getproductdetails")

    setLoading("")
   setSuccess(response.data.message)

 } catch (error) {
  setLoading("")
  setError(error.message)
  
 }

  }




  return (
    <div className='row justify-content-center'>
      <h1>Make Payment-lipa na mpesa</h1>
      
      <p className='text-success'>{product.product_name}</p>
      <p className='text-warning'>{product.product_cost}</p>
      <p className='text-secondary'>{product.product_description}</p>


      <br /><br />

      <div className='col-md-6'>

        <form action=""onSubmit={submit}>
        <p className='text-warning'>{loading}</p>
        <p className='text-success'>{success}</p>
        <p className='text-danger'>{error}</p>
      
          <input type="tel" className='form-control'placeholder='Enter Phone Number starting with 254'value={phone}onChange={(e)=>SetPhone(e.target.value)}/>
          <br />
          <button className='btn btn-secondary w-100'>make payments</button>


        </form>


      </div>





    </div>
  )
}

export default MpesaPayment