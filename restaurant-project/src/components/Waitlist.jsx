function Waitlist() {
  const waitlist = [
    "Arun",
    "Neha",
    "Rahul",
    "Anjali",
    "Ayshuu",
  ];

  return (
    <section id="dashboard"className="waitlist">
      <h2>Today's Waitlist</h2>

      {waitlist.map((person, index) => (
        <div className="wait-card" key={index}>
          <span>#{index + 1}</span>
          <p>{person}</p>
          <button>Waiting</button>
        </div>
      ))}
    </section>
  );
}

export default Waitlist;