import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
   <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Navbar */}

      <main>
        <Outlet />
      </main>

      {/* Footer */}
    </div>
  );
}