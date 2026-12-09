import { useEffect } from 'react';
import { Link, NavLink as RouterLink } from 'react-router';
import { FaHome } from '@react-icons/fontawesome5';
import { themeChange } from 'theme-change';

import {
  Nav,
  NavItem,
  NavLink,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarToggle,
} from '@/components';

import { ThemeChanger } from './ThemeChanger.tsx';

type HeaderProps = {
  title?: string;
};

type NavItemProps = { to: string; label: string };
const navigationLinks: NavItemProps[] = [
  {
    to: '/contact',
    label: 'Contact Us',
  },
  {
    to: '/counter',
    label: 'Counter',
  },
  {
    to: '/notfound',
    label: 'Not Found',
  },
  {
    to: '/test',
    label: 'Test Page',
  },
];

export const Header = ({ title }: HeaderProps) => {
  useEffect(() => {
    themeChange(false);
  }, []);

  return (
    <Navbar placement={'sticky-top'} fluid border expand={'lg'}>
      <NavbarBrand as={Link} to='/' className='me-10 flex items-center'>
        <FaHome className='me-3 block-8 inline-8' />
        {title ? <span className='font-bold'>{title}</span> : ''}
      </NavbarBrand>
      <NavbarToggle />
      <NavbarCollapse>
        <Nav>
          {navigationLinks.map(({ label, to }) => (
            <NavItem key={label}>
              <NavLink as={RouterLink} to={to}>
                {label}
              </NavLink>
            </NavItem>
          ))}
        </Nav>
        <ThemeChanger />
      </NavbarCollapse>
    </Navbar>
  );
};
