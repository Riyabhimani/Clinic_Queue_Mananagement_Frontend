import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../services/authService";
import { useAuth } from "../context/AuthProvider";

export default function Layout() {
  const navigate = useNavigate();
  const { isAdmin, isDoctor, isReceptionist, isPatient, logoutAuth } = useAuth();

  const handleLogout = () => {
    logout();
    logoutAuth();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-5">
        <h2 className="text-xl font-bold mb-6 text-emerald-600">My App</h2>

        <nav className="flex flex-col gap-3">
          <NavLink to="/" className="hover:text-emerald-500 gap-3">Dashboard</NavLink>
          
          {isAdmin && <NavLink to="/clinic">Clinic</NavLink>}

          {isDoctor && (
            <>
              <NavLink to="/reports">Reports</NavLink>
              <NavLink to="/prescriptions">Prescriptions</NavLink>
              <NavLink to="/doctor">Queue</NavLink>
            </>
          )}

          {isReceptionist && <NavLink to="/queue">Queue</NavLink>}
          {isPatient && <NavLink to="/appointments">Appointments</NavLink>}
        </nav>

        <button
          onClick={handleLogout}
          
        >
          Logout
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}