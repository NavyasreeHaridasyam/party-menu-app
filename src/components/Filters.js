// src/components/Filters.js
import React from "react";

const CATEGORIES = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];

export default function Filters({
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegOnly,
  nonVegOnly,
  onVegToggle,
  onNonVegToggle
}) {
  return (
    <div className="filters">
      <div className="tabs">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={"tab-btn " + (c === activeCategory ? "active" : "")}
            onClick={() => onCategoryChange(c)}
          >
            {c}
            <span className="tab-badge" />
          </button>
        ))}
      </div>

      <div className="controls">
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />

        <div className="toggles">
          <label className="toggle">
            <input type="checkbox" checked={vegOnly} onChange={(e) => onVegToggle(e.target.checked)} />
            <span>Veg</span>
          </label>

          <label className="toggle">
            <input type="checkbox" checked={nonVegOnly} onChange={(e) => onNonVegToggle(e.target.checked)} />
            <span>Non-Veg</span>
          </label>
        </div>
      </div>
    </div>
  );
}
