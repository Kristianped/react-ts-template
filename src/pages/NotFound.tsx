import { NavLink } from 'react-router';
import { BsEnvelope, BsHouse } from '@react-icons/bootstrap-icons';

export const NotFound = () => {
  return (
    <div className='error-page'>
      <div className='error-container container'>
        <h1 className='error-code text-6xl'>404!</h1>
        <h2 className='mb-5 text-5xl'>Page Not Found</h2>
        <p className='mb-5 text-lg font-light'>
          Sorry, an error has occurred. The requested page was not found!
        </p>

        <div className='error-actions'>
          <NavLink to='/' className='error-btn btn btn-outline btn-primary'>
            <BsHouse />
            Take me Home
          </NavLink>
          <NavLink to='/contact' className='error-btn btn btn-outline btn-primary'>
            <BsEnvelope />
            Contact Us
          </NavLink>
        </div>
      </div>
    </div>
  );
};
