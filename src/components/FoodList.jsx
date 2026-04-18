import React from 'react';
import FoodItem from './FoodItem.jsx';
function FoodList({foods,toggleStatus,deleteFood}){
    return(
        <div>
            {foods.map((food)=>(
                <FoodItem
                    key={food.id}
                    food={food}
                    toggleStatus={toggleStatus}
                    deleteFood={deleteFood}
                />
            ))}
        </div>
    );
}
export default FoodList;
