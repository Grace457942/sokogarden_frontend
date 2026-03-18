import React, { use } from 'react'
import {useState,useEffect} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'



const GetProducts = () => {

  // initializing hooks
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[products,setproducts]=useState([])
  const navigate=useNavigate()

  // a variable to store our image
  const img_url=("http://grace.alwaysdata.net/static/images/")

  // functons to fetch or get products from API
  const fetchproducts=async()=>{

    setLoading("plese wait as we retrive your product")

    try {
      
      // call your API
    const response=await axios.get("http://grace.alwaysdata.net/api/getproductdetails")

    
    setproducts(response.data)
    console.log("the response is response")
    setLoading("")


    } catch (error) {
      setLoading("")
      setError(error.message)
    }

   
    
   }
  // END OF THE FETCH FUNCTION where we call our useEffect
  useEffect(()=>{
    fetchproducts()
  },[])


  return (
    <div className='row'>
      <h1>available products</h1>

      <p className='text-warning'>{loading}</p>
      <p className='text-danger'>{error}</p>


{/* mapping through the products */}
      {products.map((product)=>(

     

      <div className='col-md-3 justify-content-center '>
        <div className='card shadow mt-3'>
          <img src={img_url+product.product_photo} alt="MilkShake"className='product_img' />

          <div className='card-body'>

            <h3 className='text-success'>{product.product_name}</h3>

            <p className='text-primary'>{product.product_description}</p>

            <b className='text-warning'>{product.product_cost}</b>
            <br />
            <input type="button" value="Purchase Now" className='btn btn-success w-100'onClick={()=>navigate("/mpesa",{state:{product}})}/>
          

          </div>

        </div>





      </div>
      ))}




    </div>
  )
}

export default GetProducts