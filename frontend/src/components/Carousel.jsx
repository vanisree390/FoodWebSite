import React from 'react';
import burgerImg from '../assets/images/BURGER.jpg';
import pizzaImg from '../assets/images/PIZZA.jpg';
import pastaImg from '../assets/images/MOMOS.jpg';

export default function Carousel() {
  return (
    <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">

      <div className="carousel-inner" id="carousel">

        {/* Search Bar (On Top) */}
        <div className="carousel-caption d-flex justify-content-center align-items-center" style={{ zIndex: "10" }}>
          <form className="d-flex w-50">
            <input className="form-control me-2" type="search" placeholder="Search food..." />
            <button className="btn btn-success text-white" type="submit">Search</button>
          </form>
        </div>

        {/* Slide 1 */}
        <div className="carousel-item active">
          <img src={pizzaImg} className="d-block w-100 carousel-img" alt="Pizza" />
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <img src={burgerImg} className="d-block w-100 carousel-img" alt="Burger" />
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <img src={pastaImg} className="d-block w-100 carousel-img" alt="Pasta" />
        </div>

      </div>

      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}