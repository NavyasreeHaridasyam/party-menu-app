import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Hero Section */}
      <header className="hero">
        <h1>🍴 Party Menu Planner</h1>
        <p>Discover Starters, Main Course, Desserts, and Sides for every occasion.</p>
        <button className="btn explore" onClick={() => navigate("/menu")}>
          Explore Menu
        </button>
      </header>

      {/* Enhanced Categories Section */}
      <section className="categories">
        <h2 className="section-title">Browse by Category</h2>
        <div className="category-grid">
          <div className="category-card" onClick={() => navigate("/menu")}>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzdVa6A9Qst6uRlqn6ypinv2eH0O-hHvtkjw&s" alt="Starters" />
            <div className="overlay">
              <h3>Starters</h3>
            </div>
          </div>
          <div className="category-card" onClick={() => navigate("/menu")}>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWeBFguhXwyleP6P0p1S62wlrFsc4ROhKvnQ&s" alt="Main Course" />
            <div className="overlay">
              <h3>Main Course</h3>
            </div>
          </div>
          <div className="category-card" onClick={() => navigate("/menu")}>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqYJO1XHwdYM3YX53F33r23t4as1qA7Cu90g&s" alt="Desserts" />
            <div className="overlay">
              <h3>Desserts</h3>
            </div>
          </div>
          <div className="category-card" onClick={() => navigate("/menu")}>
            <img src="https://t4.ftcdn.net/jpg/07/82/23/33/360_F_782233320_1Ng8hz58ZDr2NaiWpc1Zxt8isLyDJAqD.jpg" alt="Sides" />
            <div className="overlay">
              <h3>Sides</h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
