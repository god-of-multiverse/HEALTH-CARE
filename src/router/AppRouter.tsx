import { BrowserRouter, Routes, Route } from "react-router-dom";

function Landing() {
  return <h1>Landing</h1>;
}

function Dashboard() {
  return <h1>Dashboard</h1>;
}

function Scanner() {
  return <h1>Scanner</h1>;
}

function Emergency() {
  return <h1>Emergency</h1>;
}

function PainLocator() {
  return <h1>Pain Locator</h1>;
}

function Medicine() {
  return <h1>Medicine</h1>;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/scanner" element={<Scanner />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/pain-locator" element={<PainLocator />} />
        <Route path="/medicine" element={<Medicine />} />
      </Routes>
    </BrowserRouter>
  );
}