import { Outlet } from 'react-router';

import { Footer } from './Footer.tsx';
import { Header } from './header/Header.tsx';

type MainLayoutProps = {
  header?: string;
  footer: string;
};

export const MainLayout = ({ header, footer }: MainLayoutProps) => {
  return (
    <div className='flex min-h-screen flex-col'>
      <Header title={header} />
      <main className='shrink grow basis-auto'>
        <Outlet />
      </main>
      <Footer text={footer} />
    </div>
  );
};
