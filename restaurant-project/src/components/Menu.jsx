import { useState } from "react";

import burger from "../assets/burger1.jpg";
import pizza from "../assets/pizza.jpg";
import pasta from "../assets/pasta.webp";
import friedRice from "../assets/fried-rice.avif";
import ChickenBiriyani from "../assets/briyani.png";
import Fries from "../assets/fries.png";
import Chicken from "../assets/grilled chicken.png";
import Mojito from "../assets/mojito.avif";
import IceCream from "../assets/icecream.png";
import Cake from "../assets/cake1.avif";
const menu = [
 
  {
    name: "Burger",
    type: "Fast Food",
    price: "₹250",
    image: burger,
  },
  {
    name: "Pizza",
    type: "Italian",
    price: "₹450",
    image: pizza,
  },
  {
    name: "Pasta",
    type: "Italian",
    price: "₹350",
    image: pasta,
  },
  {
    name: "Fried Rice",
    type: "Chinese",
    price: "₹220",
    image: friedRice,
  },
  {
    name: "Chicken Briyani",
    type: "Indian",
    price: "₹380",
    image: ChickenBiriyani,
  },
  {
    name: "French Fries",
    type: "Fast Food",
    price: "₹180",
    image: Fries,
  },
  {
    name: "Grilled Chicken",
    type: "BBQ",
    price: "₹520",
    image: Chicken,
  },
  {
    name: "Mojito",
    type: "Beverage",
    price: "₹150",
    image: Mojito,
  },
  {
    name: "Ice Cream",
    type: "Dessert",
    price: "₹120",
    image: IceCream,
  },
  {
    name: "Chocolate Cake",
    type: "Dessert",
    price: "₹280",
    image: Cake,
  },
];

export default function Menu() {

  const [category, setCategory] = useState("All");

  const filteredMenu =
    category === "All"
      ? menu
      : menu.filter((item) => item.type === category);

  return (
    <section id="menu" className="menu">

      <div className="menu-heading">
        <h2>Today's Menu</h2>
      </div>

      <div className="menu-filter">
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Fast Food")}>Fast Food</button>
        <button onClick={() => setCategory("Italian")}>Italian</button>
        <button onClick={() => setCategory("Chinese")}>Chinese</button>
        <button onClick={() => setCategory("Indian")}>Indian</button>
        <button onClick={() => setCategory("Dessert")}>Dessert</button>
        <button onClick={() => setCategory("Beverage")}>Drinks</button>
      </div>

      <div className="menu-grid">
        {filteredMenu.map((item, index) => (
          <div className="menu-card" key={index}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.type}</p>
            <h4>{item.price}</h4>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>

    </section>
  );
}