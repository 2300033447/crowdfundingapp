import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CategoryCircle from "./CategoryCircle";
import SignInModal from "./SignInModal";

import yourCause from "../assets/Your Cause.png";
import education from "../assets/Education.png";
import medical from "../assets/Medical.png";
import animal from "../assets/Animal.png";
import emergency from "../assets/Emergency.png";
import business from "../assets/Business.png";

const categories = [
  { label: "Your Cause", img: yourCause },
  { label: "Education", img: education },
  { label: "Medical", img: medical },
  { label: "Animal", img: animal },
  { label: "Emergency", img: emergency },
  { label: "Business", img: business },
];

export default function Hero() {
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();
  const handleCategoryClick = (cat) => {
    navigate("/browse-category", { state: { name: cat.label, image: cat.img } });
  };
  return (
    <section className="hero">
      <h2>#1 crowdfunding platform</h2>
      <h1>
        Successful fundraisers
        <br />
        start here
      </h1>
      <button className="cta-btn" onClick={() => setModalOpen(true)}>
        Start a FundFlow
      </button>

      <div className="categories">
        {categories.map((c) => (
          <div key={c.label} onClick={() => handleCategoryClick(c)} style={{ cursor: "pointer" }}>
            <CategoryCircle label={c.label} img={c.img} />
          </div>
        ))}
      </div>
      <SignInModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
