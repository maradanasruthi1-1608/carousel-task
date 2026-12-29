import React, { useEffect, useState } from "react";
import "./Carousel.css";
function Carousel() {
  const [products, setProducts] = useState([]);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);
  const nextImage = () => {
    setIndex((prev) => (prev + 1) % products.length);
  };
  const prevImage = () => {
    setIndex((prev) =>
      (prev - 1 + products.length) % products.length);
  };
  if (products.length === 0) {
    return null;
  }
  const product = products[index];
  return (
    <div className="carousel-container">
      <div className="carousel-card">
        <h1>Carousel Example React-props</h1>
        <img src={product.image} alt={product.title} className="carousel-image"/>
        <h3>{product.title}</h3>
        <p>Price: ${product.price}</p>
        <div className="carousel-buttons">
          <button onClick={prevImage}>Prev Image</button>
          <button onClick={nextImage}>Next Image</button>
        </div>
      </div>
    </div>
  );
}
export default Carousel;