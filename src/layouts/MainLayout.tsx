import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#050816] text-white">
      {/* Navbar will go here */}

      <main>
        <Outlet />
      </main>

      {/* Footer will go here */}
    </div>
  );
}