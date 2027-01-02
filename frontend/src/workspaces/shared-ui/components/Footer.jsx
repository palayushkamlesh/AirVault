
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = ({
  companyName = "AirVault",
  email = "info@advancedairparts.com.au",
  phone = "[Business phone]",
  address = "Guildford, NSW 2161, Australia",
  abn = "[Insert verified ABN]",
}) => {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-3">

        {/* Company Information */}
        <div>
          <h2 className="mb-4 text-2xl font-bold text-white">
            {companyName}
          </h2>

          <p className="text-sm leading-7 text-gray-400">
            Your trusted destination for HVAC spare parts and refrigeration
            supplies.
          </p>

          <p className="mt-4 text-sm text-gray-400">
            ABN: {abn}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Quick Links
          </h3>

          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/products" className="hover:text-white">Products</Link></li>
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Contact Us
          </h3>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <FaEnvelope className="text-blue-400" />
              {email}
            </li>

            <li className="flex items-center gap-3">
              <FaPhone className="text-blue-400" />
              {phone}
            </li>

            <li className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-blue-400" />
              {address}
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 px-6 py-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} {companyName}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
