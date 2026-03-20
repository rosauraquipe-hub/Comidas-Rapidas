import React from "react";
import Header from "./components/Header";
import Hero  from "./sections/Hero";
import FoodCars from "./components/FoodCars";
import Gallery from "./sections/Gallery";
import Orders from "./sections/orders";
import Footer from "./components/Footer";








export default function App() {
  return(
    <>
    <Header/>
    <Hero/>
    <FoodCars />
    <Gallery/>
    <Orders />
    </>
  );

  
}