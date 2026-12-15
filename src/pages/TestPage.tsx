import { Column, Container, Row } from '@/components/grid';
import { Nav, NavItem, NavLink } from '@/components/nav';
import {
  Popover,
  PopoverBody,
  PopoverButton,
  PopoverContent,
  PopoverTitle,
} from '@/components/popover';

export const TestPage = () => {
  return (
    <div className='py-6'>
      <Container breakpoint={'xl'} className='text-center'>
        <Row gap={5} xl={{ gap: 10 }} className='bg-clip-content'>
          <Column size={12} className='bg-blue-500'>
            Header
          </Column>
          <Column size={3} offset={9} className='bg-green-500'>
            col-3
          </Column>
          <Column size={3} className='bg-bg-1'>
            col-3
          </Column>
          <Column size={3} className='bg-bg-2'>
            col-3
          </Column>
          <Column size={3} className='bg-bg-3'>
            col-3
          </Column>
          <Column size={3} className='bg-bg-4'>
            col-3
          </Column>
          <Column size={12} className='bg-yellow-100'>
            Footer
          </Column>
        </Row>
        <br />
        <Row rowColumns={'auto'} className='bg-clip-content'>
          <Column size={12} className='bg-blue-500'>
            Header
          </Column>
          <Column className='bg-green-500'>col</Column>
          <Column className='bg-red-500'>col</Column>
          <Column size={'auto'} className='bg-cyan-500'>
            col-auto
          </Column>
          <Column className='bg-purple-500'>col</Column>
          <Column size={6} className='bg-yellow-800'>
            col-6
          </Column>
          <Column size={12} className='bg-yellow-100'>
            Footer
          </Column>
        </Row>
        <br />
        <Row rowColumns={4} xl={{ rowColumns: 2 }} className='bg-clip-content'>
          <Column size={12} xl={{ size: 6, offset: 6 }} className='bg-blue-500'>
            Header
          </Column>
          <Column className='bg-green-500'>col</Column>
          <Column className='bg-red-500'>col</Column>
          <Column className='bg-cyan-500'>col</Column>
          <Column className='bg-purple-500'>col</Column>
          <Column size={12} className='bg-yellow-100'>
            Footer
          </Column>
        </Row>
      </Container>
      <br />

      <Nav variant='tabs' justify='center'>
        <NavItem>
          <NavLink active aria-current='page' href='#'>
            Active
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink href='#'>Link</NavLink>
        </NavItem>
        <NavItem>
          <NavLink href='#'>Much longer Nav Link</NavLink>
        </NavItem>
        <NavItem>
          <NavLink disabled href='#'>
            Disabled
          </NavLink>
        </NavItem>
      </Nav>

      <div className='collapse mbs-4 border border-border'>
        <input type='checkbox' />
        <div className='collapse-title font-semibold'>How do I create an account?</div>
        <div className='collapse-content text-sm'>
          Click the "Sign Up" button in the top right corner and follow the registration process.
        </div>
      </div>

      <div className='mbs-4 flex justify-center'>
        <Popover type='hover' delayStart='1s'>
          <PopoverButton>Hover me</PopoverButton>
          <PopoverContent>
            <PopoverTitle>This is the title</PopoverTitle>
            <PopoverBody>
              <p>This is a popover</p>
              <p>More text </p>
              <p>Even more text</p>
              <p>Long text on this line here. Very long text indeed</p>
            </PopoverBody>
          </PopoverContent>
        </Popover>
      </div>

      <div className='container-fluid mbs-4'>
        <div className='flex justify-center'>
          <a href='http://localhost:5173/test'>A link example</a>
        </div>
        <div className='mbs-3 text-center'>
          <p className='text-body'>This is fg-body</p>
          <p className='text-fg-1'>This is fg-1</p>
          <p className='text-fg-2'>This is fg-2</p>
          <p className='text-fg-3'>This is fg-3</p>
          <p className='text-fg-4'>This is fg-4</p>
        </div>
      </div>
    </div>
  );
};
