import { useState } from "react";

function BookingForm() {
  const [name, setName] = useState("");
  const [people, setPeople] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [showPopup, setShowPopup] = useState(false);
  const [token, setToken] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "" || people === "" || date === "" || time === "") {
      alert("Please fill all fields!");
      return;
    }

    const randomToken = Math.floor(Math.random() * 1000) + 1;
    setToken(randomToken);
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);

    setName("");
    setPeople("");
    setDate("");
    setTime("");
  }

  return (
    <section id="reservation"className="booking">
      <h2>Book Your Table</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Number of Guests"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <select>
        <option>Select Table</option>
        <option>Table 1</option>
        <option>Table 2 (Reserved)</option>
        <option>Table 3</option>
        <option>Table 4 (Reserved)</option>
        <option>Table 5</option>
       </select>


        <button type="submit">Reserve Table</button>
      </form>

      {showPopup && (
        <div className="popup">
          <div className="popup-box">
            <h2>🎉 Booking Successful!</h2>
            <p>Your table has been reserved.</p>
            <h3>Token No: #{token}</h3>
          </div>
        </div>
      )}
    </section>
  );
}

export default BookingForm;