// src/components/IngredientModal.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./IngredientModal.css";

export default function IngredientModal({ dish }) {
  const navigate = useNavigate();

  if (!dish) {
    return (
      <div className="ingredient-screen">
        <p>Dish not found.</p>
        <button onClick={() => navigate(-1)}>Back</button>
      </div>
    );
  }

  return (
    <div className="ingredient-screen">
      <div className="ingredient-header">
        <h2>{dish.name}</h2>
        <button onClick={() => navigate(-1)} className="btn close">Close</button>
      </div>

      <p className="dish-desc">{dish.description}</p>

      <h3>Ingredients</h3>
      <ul className="ingredients">
        {dish.ingredients && dish.ingredients.map((ing, idx) => (
          <li key={idx}>
            <strong>{ing.name}</strong> - {ing.quantity}
          </li>
        ))}
      </ul>
    </div>
  );
}
