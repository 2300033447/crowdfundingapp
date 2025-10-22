import React, { useRef, useEffect } from "react";
import "./FundraiseDropdown.css";

const sections = [
  {
  title: "How to start a FundFlow",
  desc: "Step-by-step help, examples, and more",
  },
  {
    title: "Fundraising tips",
    desc: "The ultimate fundraising tips guide",
  },
  {
    title: "Fundraising categories",
    desc: "Find the right category for you",
  },
  {
    title: "Fundraising ideas",
    desc: "Ideas to spark your creativity",
  },
  {
    title: "Team fundraising",
    desc: "Fundraise together with a team",
  },
  {
    title: "Charity fundraising",
    desc: "Fundraise for a charity",
  },
  {
    title: "Fundraising Blog",
    desc: "Resources, tips, and more",
  },
  {
    title: "Sign up as a nonprofit",
    desc: "Claim your nonprofit",
  },
];

export default function FundraiseDropdown({ open, onClose, anchorRef }) {
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        (!anchorRef || !anchorRef.current.contains(event.target))
      ) {
        onClose();
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  return (
    <div className="fundraise-dropdown" ref={dropdownRef}>
      <div className="fundraise-header">
        <span className="heart-icon">
          <svg width="32" height="32" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 32s-10.5-7.5-13.5-13.5C2.25 13.5 6 7.5 12 7.5c3 0 6 3 6 3s3-3 6-3c6 0 9.75 6 7.5 11.25C28.5 24.5 18 32 18 32z" fill="#e53e3e"/>
          </svg>
        </span>
        <span className="fundraise-heading">Fundraise Resources</span>
      </div>
      <div className="fundraise-grid">
        {sections.map((section) => (
          <div className="fundraise-section" key={section.title}>
            <div className="fundraise-title">{section.title}</div>
            <div className="fundraise-desc">{section.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
