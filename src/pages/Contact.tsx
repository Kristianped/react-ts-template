import {
  BsEnvelope,
  BsGeoAlt,
  BsInfoCircle,
  BsPhone,
  BsTelephoneFill,
} from '@react-icons/bootstrap-icons';

export const Contact = () => {
  return (
    <div className='py-6 md:container'>
      <h1 className='mb-5 text-center text-success'>
        <BsTelephoneFill className='me-4 inline' />
        Contact
      </h1>
      <div className='rounded-xl border border-base-content/30 p-6 pt-4'>
        <p>Get in touch with us!</p>
        <div className='card mt-6 rounded-xl border border-base-content/30'>
          <div className='card-body'>
            <h3 className='card-title'>
              <BsInfoCircle className='me-4' />
              Contact Information
            </h3>
            <p>
              <BsEnvelope className='me-4' />
              Email: contact@demo.com
            </p>
            <p>
              <BsPhone className='me-4' />
              Phone: (555) 123-4567
            </p>
            <p>
              <BsGeoAlt className='me-4' />
              Address: 123 Demo Street, Example City
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
