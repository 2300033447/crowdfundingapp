import React, { useRef, useEffect, useState } from "react";
import "./DonateDropdown.css";

export default function DonateDropdown({ open, onClose, anchorRef }) {
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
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
    <div className="donate-dropdown" ref={dropdownRef}>
      <div className="donate-sections">
        <div className="donate-section">
          <div className="donate-title">Categories</div>
          <div className="donate-desc">Browse fundraisers by category</div>
        </div>
        <div className="donate-section">
          <div className="donate-title">Supporter Space</div>
          <div className="donate-desc">Inspiration, FAQs, and where to give</div>
        </div>
        <div className="donate-section">
          <div className="donate-title">Crisis relief</div>
          <div className="donate-desc">Donate to verified relief</div>
        </div>
        <div className="donate-section">
          <div className="donate-title">Social Impact Funds</div>
          <div className="donate-desc">Direct support for urgent needs</div>
        </div>
        <div className="donate-section">
          <div className="donate-title">Nonprofits</div>
          <div className="donate-desc">Give to tax-deductible organizations</div>
        </div>
      </div>
    </div>
  );
}
