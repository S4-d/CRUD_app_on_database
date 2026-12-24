import { useState, useEffect } from "react";
import { getTreats, createTreat, updateTreat, deleteTreat } from "./api";
import TreatForm from "./TreatForm";

const images = {
  macarons: "/Macaron2.png",
  donuts: "/Donut.png",
  "berry milk": "/StrawberryMilk.png",
  cookies: "/Cookie1.png",
};

export default function App() {
  const [treats, setTreats] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setTreats(await getTreats());
      setError("");
    } catch {
      setError("Could not load the menu. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const save = async (data) => {
    if (editing) {
      await updateTreat(editing._id, data);
      setEditing(null);
    } else {
      await createTreat(data);
    }
    await load();
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this treat?")) return;
    await deleteTreat(id);
    if (editing && editing._id === id) setEditing(null);
    await load();
  };

  return (
    <>
      <header>
        <nav className="navbar">
          <a href="#top" className="logo">Sugar Cloud</a>
          <div className="nav-links">
            <a href="#treats">Treats</a>
            <a href="#story">Our Story</a>
            <a href="#order" className="nav-btn">Order Box</a>
          </div>
        </nav>
      </header>

      <section className="hero" id="top">
        <img src="/Macaron3.png" alt="" className="macaron" />
        <img src="/Cookie1.png" alt="" className="cookie" />
        <img src="/Cookie2.png" alt="" className="cookie2" />
        <div className="container">
          <span className="badge">Freshly Baked Daily</span>
          <h1>Treats baked to make your day sweeter.</h1>
          <p>
            Hand-piped macarons, fluffy strawberry cream puffs, and chocolate
            cookies delivered warm to your door.
          </p>
          <div className="hero-buttons">
            <a href="#order" className="btn-primary">Build a Treat Box</a>
          </div>
        </div>
      </section>

      <section className="section" id="treats">
        <div className="container">
          <h2 className="section-title">Today's Menu</h2>
          <p className="section-subtitle">Made with no artificial flavors.</p>

          {loading && <p className="status-msg">Loading...</p>}
          {error && <p className="status-msg">{error}</p>}

          <div className="card-grid">
            {treats.map((t) => {
              const img = images[t.name.toLowerCase().trim()];
              return (
                <div className="card" key={t._id}>
                  <div className="card-icon">
                    {img ? (
                      <img src={img} alt={t.name} />
                    ) : (
                      <span className="card-emoji">{t.emoji}</span>
                    )}
                  </div>
                  <h3>{t.name}</h3>
                  <p>{t.description}</p>
                  <strong className="card-price">₹{t.price}</strong>
                  <div className="card-buttons">
                    <button onClick={() => setEditing(t)}>Edit</button>
                    <button onClick={() => remove(t._id)}>Delete</button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="manage-wrap">
            <TreatForm
              editing={editing}
              onSave={save}
              onCancel={() => setEditing(null)}
            />
          </div>

          <div className="story-box" id="story" style={{ marginTop: "48px" }}>
            <h2>Baked in Small Batches</h2>
            <p>
              Every pastry is piped, glazed, and packed by hand in our pastel
              kitchen. Whether you are studying late or celebrating with
              friends, we box up a little box of happiness just for you.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section" id="order">
        <h2>Ready for a sugar rush?</h2>
        <p>Pick any 6 treats and get a free sticker sheet in your pastel gift box.</p>
        <a href="#treats" className="btn-primary">Order Your 6-Piece Box — ₹599</a>
      </section>

      <footer>
        <div className="footer-links">
          <a href="#treats">Menu</a>
          <a href="#story">About</a>
          <a href="#top">Instagram</a>
          <a href="#order">Contact</a>
        </div>
        <p>© 2026 Sugar Cloud Bakery. All rights reserved.</p>
      </footer>
    </>
  );
}
