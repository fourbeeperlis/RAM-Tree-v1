import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import ScrollToTop from "@/components/common/ScrollToTop";
import { featuredPersonId } from "@/data/demoData";
import AnalyticsPage from "@/pages/AnalyticsPage";
import AboutPage from "@/pages/AboutPage";
import BranchesPage from "@/pages/BranchesPage";
import Home from "@/pages/Home";
import ProfilePage from "@/pages/ProfilePage";
import SearchPage from "@/pages/SearchPage";
import TimelinePage from "@/pages/TimelinePage";
import TreePage from "@/pages/TreePage";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/profile/:personId" element={<ProfilePage />} />
        <Route path="/tree/:personId" element={<TreePage />} />
        <Route path="/branches" element={<BranchesPage />} />
        <Route path="/timeline" element={<TimelinePage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/featured-profile" element={<Navigate to={`/profile/${featuredPersonId}`} replace />} />
        <Route path="/featured-branch" element={<Navigate to="/branches" replace />} />
        <Route path="/branch/:branchId" element={<BranchesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
