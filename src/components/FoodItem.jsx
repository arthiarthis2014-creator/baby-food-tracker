import React from "react";
function FoodItem({food,toggleStatus,deleteFood}){
    return(
        <div className="d-flex justify-content-between align-items-center mb-3 p-3 border rounded">
            <div>
                <h5 className="mb-1">{food.name}</h5>
            <p className="mb-1">Status:{""}
            <span className={food.status==="Pending"?"text-danger":"text-success"}>{food.status}</span>
            </p>
            <p className="text-muted small mb-0">{food.date}</p>
            </div>
            <div className="d-flex gap-2 ">
                <button className="btn btn-sm btn-outline-primary" onClick={()=>toggleStatus(food.id)}>Toggle Status</button>
                <button className="btn btn-sm btn-outline-danger" onClick={()=>deleteFood(food.id)} >Delete</button>
            </div>
        </div>
    );
}   
export default FoodItem;                                                                                