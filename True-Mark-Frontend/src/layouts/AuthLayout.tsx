import { Outlet } from 'react-router-dom';

export const AuthLayout = () => {
  return (
    <div className='layout-AuthLayout min-h-screen'>
      <header className='p-4 bg-truemark-purple-dark text-white'>TrueMark AuthLayout</header>
      <main className='p-8'>
        <Outlet />
      </main>
    </div>
  );
};
