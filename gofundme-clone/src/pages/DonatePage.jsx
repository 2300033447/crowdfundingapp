import React from "react";

export default function DonatePage() {
  return (
    <div>
      <h1>Donate to a Fundraiser</h1>
      <form>
        <label>
          Amount:
          <input type="number" min="1" placeholder="Enter amount" />
        </label>
        <button type="submit">Donate</button>
      </form>
    </div>
  );
}
