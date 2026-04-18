import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css';
import FoodInput from './components/FoodInput.jsx';
import FoodList from './components/FoodList.jsx';

function App() {
 const[foods,setFoods]=useState([]);
 //Load Foods from localStorage
  useEffect(()=>{
    const savedFoods=localStorage.getItem("foods");
    if(savedFoods){
      setFoods(JSON.parse(savedFoods));
    }
  },[]);
  //Save Foods to localStorage
  useEffect(()=>{
    localStorage.setItem("foods",JSON.stringify(foods));
  },[foods]);
 //Add Food
 const addFood=(name)=>{
  const newFood={
    id:Date.now(),
    name:name,
    status:"Pending",
    date:new Date().toLocaleDateString()
  };
  setFoods([newFood,...foods]);
  };
  //Toggle Status
  const toggleStatus=(id)=>{
    const updatedFoods=foods.map((food)=>
    food.id===id
  ?{...food,status:food.status==="Pending"?"Eaten":"Pending"}
:food
);
setFoods(updatedFoods);
  };
//Delete Food
const deleteFood=(id)=>{
  setFoods(foods.filter((food)=>food.id!==id));
};
return(
  <div className='container mt-5' style={{maxWidth:"600px"}}>
    <h2 className='text-center mb-4'>Baby Food Tracker</h2>
    <FoodInput addFood={addFood}/>
    {foods.length===0?(<p className='text-center text-muted'>No foods added yet.</p>)
    :(<FoodList
    foods={foods}
    toggleStatus={toggleStatus}
    deleteFood={deleteFood}/>
    )}
    <p className='text-center t-3'>Total Foods:{foods.length}</p>
  </div>
);
  }

export default App
