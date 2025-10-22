import { useLocation } from "react-router-dom";
import FundraiserCTA from "../components/FundraiserCTA";

export default function BrowseCategoryPage() {
  const location = useLocation();
  const category = location.state || null;
  return (
    <div>
      {!category && (
        <>
          <h1>Browse by Category</h1>
          <p>Explore fundraisers grouped by categories such as Medical, Education, Emergency, Animal, Business, and more. Select a category to view all related campaigns.</p>
        </>
      )}
      {category && <FundraiserCTA category={category} />}
    </div>
  );
}
