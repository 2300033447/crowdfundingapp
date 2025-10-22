


import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import SignInModal from "./SignInModal";
import DonateDropdown from "./DonateDropdown";
import FundraiseDropdown from "./FundraiseDropdown";
import "./HeaderBar.css";



export default function Header() {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'donate', 'fundraise', or null
  const donateBtnRef = useRef(null);
  const fundraiseBtnRef = useRef(null);

  const handleStartClick = (e) => {
    e.preventDefault();
    setActiveDropdown(null);
    setModalOpen(true);
  };
  const handleDonateClick = () => {
    setActiveDropdown((cur) => (cur === 'donate' ? null : 'donate'));
  };
  const handleFundraiseClick = () => {
    setActiveDropdown((cur) => (cur === 'fundraise' ? null : 'fundraise'));
  };

  return (
    <header className="header-bar">
      <div className="header-left">
        <div className="dropdown">
          <button
            className="dropbtn"
            onClick={() => {
              setActiveDropdown(null);
              navigate("/search");
            }}
          >
            Search
          </button>
        </div>
        <div className="dropdown" style={{position: 'relative'}}>
          <button
            className="dropbtn"
            ref={donateBtnRef}
            onClick={handleDonateClick}
            disabled={activeDropdown && activeDropdown !== 'donate'}
            style={activeDropdown && activeDropdown !== 'donate' ? { opacity: 0.5, pointerEvents: 'none' } : {}}
          >
            Donate
          </button>
          <DonateDropdown
            open={activeDropdown === 'donate'}
            onClose={() => setActiveDropdown(null)}
            anchorRef={donateBtnRef}
          />
        </div>
      </div>
      <div className="header-center">
        <div className="logo">FundFlow</div>
      </div>
      <nav>
        <div className="dropdown" style={{position: 'relative'}}>
          <button
            className="dropbtn"
            ref={fundraiseBtnRef}
            onClick={handleFundraiseClick}
            disabled={activeDropdown && activeDropdown !== 'fundraise'}
            style={activeDropdown && activeDropdown !== 'fundraise' ? { opacity: 0.5, pointerEvents: 'none' } : {}}
          >
            Fundraise
          </button>
          <FundraiseDropdown
            open={activeDropdown === 'fundraise'}
            onClose={() => setActiveDropdown(null)}
            anchorRef={fundraiseBtnRef}
          />
        </div>
        <div className="dropdown">
          <button className="start-btn" onClick={handleStartClick}
            disabled={!!activeDropdown}
            style={activeDropdown ? { opacity: 0.5, pointerEvents: 'none' } : {}}
          >Start a FundFlow</button>
        </div>
      </nav>
      <SignInModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </header>
  );
}
