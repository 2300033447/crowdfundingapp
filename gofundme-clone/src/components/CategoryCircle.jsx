import React from "react";

export default function CategoryCircle({ label, img }) {
  return (
    <div className="category-circle">
      <div className="circle-img">
        <img src={img} alt={label} />
      </div>
      <p>{label}</p>
    </div>
  );
}
