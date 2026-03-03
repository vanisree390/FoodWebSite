import React, { useEffect, useState } from 'react';

import Footer from '../components/Footer';
import Carousel from '../components/Carousel';
import Card from '../components/Card';

export default function Home() {
  const [menu, setMenu] = useState([]);

  // Fetch menu data from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/foodData")
      .then(res => res.json())
      .then(data => setMenu(data.menu || data)) // safe fallback
      .catch(err => console.error("Error fetching menu:", err));
  }, []);

  return (
    <div>
      
      <Carousel />

      <div className="container my-4">
        {/* Loop through each category */}
        {menu?.length > 0 && menu.map(category => (
          <div key={category.categoryName} className="mb-5">
            <h3 className="m-3">{category.categoryName}</h3>
            <hr />

            {/* Grid of cards */}
            <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
              {category.items.map(item => (
                <div key={item.foodName} className="col">
                  <Card
                    foodname={item.foodName}
                    // options for Full and Half price
                    options={[{
                      Full: item.totalPrice,
                      Half: Math.floor(item.totalPrice / 2)
                    }]}
                    imgSrc={item.img}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Optional: If no menu items found */}
        {menu?.length === 0 && (
          <div className="text-center mt-5">
            <h5>No menu items found</h5>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}