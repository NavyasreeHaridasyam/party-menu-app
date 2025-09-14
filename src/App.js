// src/App.js
import React, { useMemo, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Home from "./components/Home";
import NotFound from "./components/NotFound";
import "./App.css";

import Filters from "./components/Filters";
import DishList from "./components/DishList";
import { dishes as ALL_DISHES } from "./data/mockDishes";
import IngredientModal from "./components/IngredientModal";

function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState("MAIN COURSE");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [nonVegOnly, setNonVegOnly] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  // filter logic
  const filtered = useMemo(() => {
    return ALL_DISHES.filter(d => {
      if (d.mealType !== activeCategory) return false;
      if (vegOnly && d.type !== "VEG") return false;
      if (nonVegOnly && d.type !== "NON-VEG") return false;
      if (searchTerm.trim()) {
        const q = searchTerm.trim().toLowerCase();
        return d.name.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeCategory, vegOnly, nonVegOnly, searchTerm]);

  const countsPerCategory = useMemo(() => {
    const cats = ["STARTER","MAIN COURSE","DESSERT","SIDES"];
    const map = {};
    cats.forEach(c => {
      map[c] = ALL_DISHES.filter(d => d.mealType === c && selectedIds.includes(d.id)).length;
    });
    return map;
  }, [selectedIds]);

  function handleAdd(id) {
    setSelectedIds(prev => prev.includes(id) ? prev : [...prev, id]);
  }
  function handleRemove(id) {
    setSelectedIds(prev => prev.filter(x => x !== id));
  }

  const totalSelected = selectedIds.length;

  return (
    <div className="app-container">
      <Filters
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegOnly={vegOnly}
        nonVegOnly={nonVegOnly}
        onVegToggle={setVegOnly}
        onNonVegToggle={setNonVegOnly}
      />

      {/* show counts near tabs (override the tab badges via CSS by updating DOM after render is brittle,
          so we add a small counts panel) */}
      <div className="category-counts">
        {["STARTER","MAIN COURSE","DESSERT","SIDES"].map(c => (
          <div key={c} className={"cat-count " + (c === activeCategory ? "active" : "")}>
            <button className="cat-btn" onClick={() => setActiveCategory(c)}>{c}</button>
            <span className="count-bubble">{countsPerCategory[c] || 0}</span>
          </div>
        ))}
      </div>

      <section className="dishes-section">
        <DishList dishes={filtered} selectedIds={selectedIds} onAdd={handleAdd} onRemove={handleRemove} />
      </section>

      <footer className="summary-footer">
        <div>
          <strong>Total Dishes Selected: {totalSelected}</strong>
        </div>
        {/* <div>
          <button className="btn continue" onClick={() => alert("Continue pressed — no navigation required.")}>
            Continue
          </button>
        </div> */}
      </footer>
    </div>
  );
}

function IngredientScreenWrapper() {
  // find dish by id param using react-router's hooks
  // but IngredientModal expects a dish object
  // we'll use useParams inside a small wrapper
  const { id } = useParams();
  const dishId = Number(id);
  const dish = ALL_DISHES.find(d => d.id === dishId);
  return <IngredientModal dish={dish} />;
}

import { useParams } from "react-router";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ingredient/:id" element={<IngredientModalRouter />} />
      <Route path="/menu" element={<HomeScreen />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

// Small router wrapper to use useParams — placed at bottom to keep App tidy
function IngredientModalRouter() {
  const { id } = useParams();
  const dishId = Number(id);
  const dish = ALL_DISHES.find(d => d.id === dishId);
  return <IngredientModal dish={dish} />;
}
