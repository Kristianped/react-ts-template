import image from '@assets/react.png';
import {
  BsFacebook,
  BsTwitterX,
  BsGithub,
  BsBluesky,
  BsInstagram,
} from '@react-icons/bootstrap-icons';
import { Link, NavLink as RouterLink } from 'react-router';

import {
  Footer as FooterComponent,
  FooterBrand,
  FooterCopyright,
  FooterDivider,
  FooterIcon,
  FooterLink,
  FooterLinkGroup,
  FooterSection,
  FooterTitle,
} from '@/components';
import { Column } from '@/components/grid';

type LinkProps = { to: string; label: string };
type GroupProps = { title: string; links: LinkProps[] };

const company: GroupProps = {
  title: 'Company',
  links: [
    {
      to: '/about',
      label: 'About',
    },
    {
      to: '/career',
      label: 'Career',
    },
    {
      to: '/brand',
      label: 'Brand Center',
    },
    {
      to: '/contact',
      label: 'Contact us',
    },
  ],
};
const legal: GroupProps = {
  title: 'Legal',
  links: [
    {
      to: '/privacy',
      label: 'Privacy Policy',
    },
    {
      to: '/licensing',
      label: 'Licensing',
    },
    {
      to: '/conditions',
      label: 'Terms & Conditions',
    },
  ],
};
const download: GroupProps = {
  title: 'Download',
  links: [
    {
      to: '/ios',
      label: 'iOS',
    },
    {
      to: '/android',
      label: 'Android',
    },
    {
      to: '/windows',
      label: 'Windows',
    },
    {
      to: '/mac',
      label: 'MacOS',
    },
  ],
};

const LinkGroup = (props: GroupProps) => {
  return (
    <Column size={6} md={{ size: 3 }}>
      <FooterTitle title={props.title} className='ps-8' />
      <FooterLinkGroup direction='vertical'>
        {props.links.map(({ label, to }) => (
          <FooterLink key={label} as={Link} to={to}>
            {label}
          </FooterLink>
        ))}
      </FooterLinkGroup>
    </Column>
  );
};

type Props = {
  text: string;
};
export const Footer = ({ text }: Props) => {
  return (
    <FooterComponent borderColor>
      <FooterSection row className='gy-7'>
        <Column size={6} md={{ size: 3 }}>
          <div className='ps-8'>
            <FooterBrand
              src={image}
              alt='React logo'
              as={Link}
              to='https://react.dev/'
              name='React'
            />
            <p className='ms-2 mbs-2 mbe-0 text-sm'>
              Designed and built by Kristian with the help of Tailwind and DaisyUI
            </p>
          </div>


        </Column>
        <LinkGroup title={company.title} links={company.links} />
        <LinkGroup title={legal.title} links={legal.links} />
        <LinkGroup title={download.title} links={download.links} />
      </FooterSection>

      <FooterDivider />

      <FooterSection className='md:flex md:items-center md:justify-between'>
        <FooterCopyright by={text} href='#' className='md:ms-4' />
        <div className='mbs-4 flex items-center justify-center space-x-6 md:me-4 md:mbs-0'>
          <FooterIcon as={RouterLink} to='/facebook' icon={BsFacebook} />
          <FooterIcon as={RouterLink} to='/instagram' icon={BsInstagram} />
          <FooterIcon as={RouterLink} to='/twitter' icon={BsTwitterX} />
          <FooterIcon as={RouterLink} to='/bluesky' icon={BsBluesky} />
          <FooterIcon as={RouterLink} to='/github' icon={BsGithub} />
        </div>
      </FooterSection>
    </FooterComponent>
  );
};
