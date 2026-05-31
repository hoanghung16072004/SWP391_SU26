import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-4 py-8">
        <div className="w-full rounded-3xl bg-white p-8 shadow-lg shadow-slate-200/50">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
