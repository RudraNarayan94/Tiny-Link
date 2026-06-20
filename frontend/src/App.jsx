import {BrowserRouter, Routes, Route} from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import AnalyticsPage from "./pages/AnalyticsPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import ImprintPage from "./pages/ImprintPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login Page - No Layout */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Main App Routes with Layout */}
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={<HomePage />}
          />
          <Route
            path="/analytics/:shortCode"
            element={<AnalyticsPage />}
          />
          <Route
            path="/profile"
            element={<ProfilePage />}
          />
          <Route
            path="/imprint"
            element={<ImprintPage />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;