import {useState} from "react";
function FoodInput({addFood}){
    const[foodName,setFoodName]=useState("");
    const handleAdd=()=>{
        if(!foodName.trim())return;
        addFood(foodName);
        setFoodName("");
    };
    return(
        <div className="input-group mb-3">
            <input type="text" className="form-control" placeholder="Enter food name..."
            value={foodName}
            onChange={(e)=>setFoodName(e.target.value)} />
            <button className="btn btn-primary " onClick={handleAdd}>Add Food</button>
        </div>
    );
}
export default FoodInput;