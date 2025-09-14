// src/components/DishList.js
import React from "react";
import DishCard from "./DishCard";

export default function DishList({ dishes, selectedIds, onAdd, onRemove }) {
  if (!dishes.length) {
    return <div className="empty">No dishes found.</div>;
  }
  return (
    <div className="dish-list">
      {dishes.map((d) => (
        <DishCard
          key={d.id}
          dish={d}
          isSelected={selectedIds.includes(d.id)}
          onAdd={onAdd}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}
