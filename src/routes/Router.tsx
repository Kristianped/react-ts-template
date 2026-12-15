import { createBrowserRouter } from 'react-router';

import { MainLayout } from '@/layouts';
import { Contact, Counter, Home, NotFound, TestPage } from '@/pages';

type RouterProps = {
  header?: string;
  footer: string;
};

const createRouter = ({ header, footer }: RouterProps) => {
  return createBrowserRouter([
    {
      path: '/',
      Component() {
        return <MainLayout header={header} footer={footer} />;
      },
      children: [
        {
          index: true,
          Component: Home,
        },
        {
          path: 'contact',
          Component: Contact,
        },
        {
          path: 'counter',
          Component: Counter,
        },
        {
          path: 'test',
          Component: TestPage,
        },
        {
          path: '*',
          Component: NotFound,
        },
      ],
    },
  ]);
};

export default createRouter;
