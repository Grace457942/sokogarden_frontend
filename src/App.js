import logo from './logo.svg';
import './App.css';
import'bootstrap/dist/css/bootstrap.min.css';

import {BrowserRouter as Router,Routes,Route,Link} from'react-router-dom';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import GetProducts from './components/GetProducts';
import AddProducts from './components/AddProducts';
import MpesaPayment from './components/MpesaPayment';




function App() {
  
  return (
     <Router>
    <div className="App">
      <header className="App-header">
        <h1 className='text-warning'>sokogarden_buy and sell online</h1>
        
      </header>
      <nav>
      <Link to="/signup" className='btn btn-dark m-2'>Sign up</Link>
      <Link to="/signin" className='btn btn-dark m-2'>Sign in</Link>
      <Link to="/getproducts"className='btn btn-dark m-2'>getproducts</Link>
      <Link to="/addproducts"className='btn btn-dark m-2'>addproducts</Link>
      

      </nav>
    
      <Routes>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path='/signin' element={<SignIn/>}/>
        <Route path='/addproducts'element={<AddProducts/>}/>
        <Route path='/getproducts'element={<GetProducts/>}/>
        <Route path='/mpesa'element={<MpesaPayment/>}/>

      </Routes>



    </div>
    </Router>
  );
}

export default App;
