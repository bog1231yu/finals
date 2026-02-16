import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-crimson-900 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4 text-crimson-50">About JobsHub</h3>
            <p className="text-crimson-200">
              Connect companies with talented professionals. A modern job board platform
              for everyone.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 text-crimson-50">Quick Links</h3>
            <ul className="text-crimson-200">
              <li><a href="/jobs" className="hover:text-white transition">Browse Jobs</a></li>
              <li><a href="/register/company" className="hover:text-white transition">Post a Job</a></li>
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4 text-crimson-50">Contact</h3>
            <p className="text-crimson-200">
              Email: info@jobshub.com<br />
              Phone: +1 (555) 123-4567
            </p>
          </div>
        </div>
        <div className="border-t border-crimson-700 pt-8 text-center text-crimson-200">
          <p>&copy; 2026 JobsHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
