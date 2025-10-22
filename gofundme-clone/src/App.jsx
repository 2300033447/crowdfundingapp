import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";

import SearchPage from "./pages/SearchPage";
import DonatePage from "./pages/DonatePage";
import FundraisePage from "./pages/FundraisePage";
import StartPage from "./pages/StartPage";
import SearchFundraisersPage from "./pages/SearchFundraisersPage";
import BrowseCategoryPage from "./pages/BrowseCategoryPage";
import NearbyCampaignsPage from "./pages/NearbyCampaignsPage";
import OneTimeDonationPage from "./pages/OneTimeDonationPage";
import MonthlyGivingPage from "./pages/MonthlyGivingPage";
import GiftCardsPage from "./pages/GiftCardsPage";
import PersonalFundraiserPage from "./pages/PersonalFundraiserPage";
import CharityFundraiserPage from "./pages/CharityFundraiserPage";
import TeamFundraiserPage from "./pages/TeamFundraiserPage";
import StartForYourselfPage from "./pages/StartForYourselfPage";
import StartForFriendPage from "./pages/StartForFriendPage";
import NonProfitCampaignPage from "./pages/NonProfitCampaignPage";

export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/fundraise" element={<FundraisePage />} />
        <Route path="/start" element={<StartPage />} />
        <Route path="/search-fundraisers" element={<SearchFundraisersPage />} />
        <Route path="/browse-category" element={<BrowseCategoryPage />} />
        <Route path="/nearby-campaigns" element={<NearbyCampaignsPage />} />
        <Route path="/one-time-donation" element={<OneTimeDonationPage />} />
        <Route path="/monthly-giving" element={<MonthlyGivingPage />} />
        <Route path="/gift-cards" element={<GiftCardsPage />} />
        <Route path="/personal-fundraiser" element={<PersonalFundraiserPage />} />
        <Route path="/charity-fundraiser" element={<CharityFundraiserPage />} />
        <Route path="/team-fundraiser" element={<TeamFundraiserPage />} />
        <Route path="/start-for-yourself" element={<StartForYourselfPage />} />
        <Route path="/start-for-friend" element={<StartForFriendPage />} />
        <Route path="/non-profit-campaign" element={<NonProfitCampaignPage />} />
      </Routes>
    </Router>
  );
}
