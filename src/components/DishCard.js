// src/components/DishCard.js
import React from "react";
import { Link } from "react-router-dom";

export default function DishCard({ dish, isSelected, onAdd, onRemove, onViewIngredients }) {
  return (
    <div className={"dish-card " + (isSelected ? "selected" : "")}>
      <div className="dish-image">
        {/* placeholder image */}
        <div className="image-placeholder">
          {dish.image ? <img alt={dish.name} src={dish.image} />
 : <div className="img-txt">{dish.name.split(" ")[0]}</div>}
        </div>
        <div className="veg-dot">{dish.type === "VEG" ? "Veg" : "Non-Veg"}</div>
      </div>

      <div className="dish-info">
        <h3 className="dish-name">{dish.name}</h3>
        <p className="dish-desc">{dish.description}</p>

        <div className="dish-actions">
          {isSelected ? (
            <button className="btn remove" onClick={() => onRemove(dish.id)}>Remove</button>
          ) : (
            <button className="btn add" onClick={() => onAdd(dish.id)}>Add</button>
          )}

          {/* navigate to ingredient detail screen */}
          <Link to={`/ingredient/${dish.id}`} className="btn ingredient" onClick={() => onViewIngredients && onViewIngredients(dish)}>
            Ingredient
          </Link>
        </div>
      </div>
    </div>
  );
}
