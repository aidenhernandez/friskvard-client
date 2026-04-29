import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { session, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-blue-600">
            Friskvård
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/providers" className="text-gray-600 hover:text-gray-900">
              Leverantörer
            </Link>
            {session?.authenticated ? (
              <>
                <Link to="/admin" className="text-gray-600 hover:text-gray-900">
                  Admin
                </Link>
                <button
                  onClick={logout}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Logga ut
                </button>
              </>
            ) : (
              <Link to="/admin/login" className="text-gray-600 hover:text-gray-900">
                Admin
              </Link>
            )}
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
}