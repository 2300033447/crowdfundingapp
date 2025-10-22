import React from "react";
import "./FundraiserCTA.css";

export default function FundraiserCTA({ category }) {
  if (!category) return null;
  const { name, image } = category;

  return (
    <div className="fundraiser-cta-root">
      <div className="fundraiser-cta-box">
        <h2 className="fundraiser-cta-title">
          Start a {name} Fundraiser on GoFundMe
        </h2>
        <p className="fundraiser-cta-desc">
          Raise money to help cover the cost of {name.toLowerCase()} expenses. GoFundMe is the trusted place to fundraise for {name.toLowerCase()} cost assistance.
        </p>
        <button className="fundraiser-cta-btn">Start a GoFundMe</button>
      </div>
      <div className="fundraiser-cta-image-wrap">
        <img src={image} alt={name + " category"} className="fundraiser-cta-image" />
      </div>
    </div>
  );
}
