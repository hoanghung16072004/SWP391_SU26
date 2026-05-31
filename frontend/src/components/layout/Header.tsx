import { Link } from 'react-router-dom';
import { useAuth } from '../../services/hooks/useAuth';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-lg font-bold text-slate-900">
          TutorFinder
        </Link>
        <nav className="flex items-center gap-3 text-sm text-slate-700">
          <Link to="/tutors" className="hover:text-slate-900">Tutors</Link>
          <Link to="/job-board" className="hover:text-slate-900">Jobs</Link>
          {user ? (
            <>
              <Link to="/notifications" className="hover:text-slate-900">Notifications</Link>
              <button onClick={logout} className="text-slate-700 hover:text-slate-900">
                Logout
              </button>
            </>
          ) : (
            <Link to="/auth/login" className="hover:text-slate-900">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
