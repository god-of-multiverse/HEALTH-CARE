import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Landing from "../pages/Landing";
import Scanner from "../pages/Scanner";
import Dashboard from "../pages/Dashboard";
import Emergency from "../pages/Emergency";
import PainLocator from "../pages/PainLocator";
import Medicine from "../pages/Medicine";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/pain-locator" element={<PainLocator />} />
          <Route path="/medicine" element={<Medicine />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}