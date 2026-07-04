import burger from "../assets/burger1.jpg";
import pizza from "../assets/pizza.jpg";
import briyani from "../assets/briyani.png";
import mojito from "../assets/mojito.avif";
import cake from "../assets/cake1.avif";

const specials = [
  {
    name: "Burger",
    price: "₹250",
    offer: "20% OFF",
    status: "Take Away",
    image: burger,
  },
  {
    name: "Pizza",
    price: "₹450",
    offer: "Best Seller",
    status: "Dine In",
    image: pizza,
  },
  {
    name: "Chicken Biriyani",
    price: "₹380",
    offer: "Chef's Special",
    status: "Available",
    image: briyani,
  },
  {
    name: "Mojito",
    price: "₹150",
    offer: "15% OFF",
    status: "Cold Drink",
    image: mojito,
  },
  {
    name: "Chocolate Cake",
    price: "₹280",
    offer: "Sweet Deal",
    status: "Dessert",
    image: cake,
  },
];

export default function Specials() {
  return (
    <section id="specials" className="specials">
      <h2>Today's Specials</h2>

      <div className="special-grid">
        {specials.map((item, index) => (
          <div className="special-card" key={index}>
            <img src={item.image} alt={item.name} />

            <span className="offer">{item.offer}</span>

            <h3>{item.name}</h3>

            <h4>{item.price}</h4>

            <p>{item.status}</p>

            <button>Add to Cart</button>
          </div>
        ))}
      </div>
      
    <div style={{ textAlign: "center", marginTop: "30px" }}>
    <a href="#menu" className="view-menu-btn">
        View Full Menu
    </a>
</div>

    </section>
  );
}