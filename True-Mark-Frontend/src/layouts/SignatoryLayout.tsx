import { Outlet } from 'react-router-dom';

export const SignatoryLayout = () => {
  return (
    <div className='layout-SignatoryLayout min-h-screen'>
      <header className='p-4 bg-truemark-purple-dark text-white'>TrueMark SignatoryLayout</header>
      <main className='p-8'>
        <Outlet />
      </main>
    </div>
  );
};
