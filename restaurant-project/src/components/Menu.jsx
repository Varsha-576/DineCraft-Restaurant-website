import burger from "../assets/burger1.jpg";
import pizza from "../assets/pizza.jpg";
import pasta from "../assets/pasta.webp";
import friedRice from "../assets/fried-rice.avif";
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
];

export default function Menu() {
  return (
    <section className="menu">

      <div className="menu-heading">
        <h2>Today's Menu</h2>
      </div>
    
      <div className="menu-grid">
        {menu.map((item, index) => (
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