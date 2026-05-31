import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200/50">
          <nav className="space-y-3 text-sm text-slate-700">
            <a href="/admin/users" className="block rounded-lg px-3 py-2 hover:bg-slate-100">User Management</a>
            <a href="/admin/verification" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Tutor Verification</a>
            <a href="/admin/job-approval" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Job Approval</a>
            <a href="/admin/bookings" className="block rounded-lg px-3 py-2 hover:bg-slate-100">Booking Management</a>
          </nav>
        </aside>
        <section className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200/50">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
