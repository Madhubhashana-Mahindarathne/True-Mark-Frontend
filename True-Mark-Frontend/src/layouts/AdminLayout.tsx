import { Outlet } from 'react-router-dom';

export const AdminLayout = () => {
  return (
    <div className='layout-AdminLayout min-h-screen'>
      <header className='p-4 bg-truemark-purple-dark text-white'>TrueMark AdminLayout</header>
      <main className='p-8'>
        <Outlet />
      </main>
    </div>
  );
};
