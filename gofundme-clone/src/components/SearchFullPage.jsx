import React from "react";
import "./SearchFullPage.css";

export default function SearchFullPage() {
  return (
    <div className="search-fullpage-bg">
      <div className="search-fullpage-container">
        <h1 className="search-main-heading">Find fundraisers and nonprofits</h1>
        <div className="search-subheading">Find fundraisers by person's name, location, title, or keyword.</div>
        <form className="searchbar-form" onSubmit={e => e.preventDefault()}>
          <span className="searchbar-icon">
            <svg width="26" height="26" fill="none" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" stroke="#888" strokeWidth="2" />
              <path d="M20 20l-3.5-3.5" stroke="#888" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <input
            className="searchbar-input"
            type="text"
            placeholder="Search"
            autoFocus
          />
        </form>
      </div>
    </div>
  );
}
