import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import companyLogo from '../Images/companyLogo.webp';
import { Menu, Close, ExpandMore } from '@mui/icons-material';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const navItems = [
    { id: 1, name: 'Platform', link: '/platform' },
    { id: 2, name: 'Knowledge Zone', dropdown: [
      { name: 'Supply Chain', link: '/knowledge-zone/supply-chain' },
      { name: 'Quality Control', link: '/knowledge-zone/quality-control' },
      { name: 'Operations', link: '/knowledge-zone/operations' },
    ] },
    { id: 3, name: 'HR Zone', dropdown: [
      { name: 'HR3D Matrix', link: '/Hr-Zone/hr3dmatrix' },
      { name: '5 Why Analysis', link: '/Hr-Zone/5why' },
      { name: '5 How Analysis', link: '/Hr-Zone/5how' },
    ] },
    { id: 4, name: 'Join Us', link: '/join-us' },
    { id: 5, name: 'About Us', dropdown: [
      { name: 'Abouts Us', link: '/about-us' },
      { name: 'Gallery', link: '/about-us/gallery' },
    ] },
    { id: 6, name: 'Contact Us', link: '/contact-us' },
  ];

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="bg-gradient-to-r from-orange-200 via-orange-300 to-white fixed top-0 w-full z-10 shadow-md">
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-20">
        <div className="flex-shrink-0">
          <Link to="/">
            <img src={companyLogo} alt="Company Logo" className="h-12 filter drop-shadow-md" />
          </Link>
        </div>

        <ul className="hidden md:flex space-x-8 items-center">
          {navItems.map((item) => (
            <li
              key={item.id}
              className="relative group"
              onMouseEnter={() => setOpenDropdown(item.id)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              {item.link ? (
                <Link
                  to={item.link}
                  className="text-gray-500 font-medium text-lg pb-2 hover:text-orange-900 transition-colors duration-300 tracking-wide flex items-center relative group"
                >
                  {item.name}
                  <span className="absolute left-0 bottom-0 w-0 h-1 bg-orange-700 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ) : (
                <span
                  className="text-gray-600 font-medium text-lg pb-2 hover:text-orange-900 transition-colors duration-300 tracking-wide flex items-center cursor-pointer relative group"
                >
                  {item.name} {item.dropdown && <ExpandMore className="ml-1" />}
                  <span className="absolute left-0 bottom-0 w-0 h-1 bg-orange-700 transition-all duration-300 group-hover:w-full"></span>
                </span>
              )}
              {item.dropdown && openDropdown === item.id && (
                <ul className="absolute top-full left-0 mt-0 bg-white shadow-lg rounded-md py-2 w-40 z-20">
                  {item.dropdown.map((subItem, index) => (
                    <li key={index} className="px-4 py-2 hover:bg-orange-100">
                      <Link
                        to={subItem.link}
                        className="text-orange-700 hover:text-orange-900 block"
                      >
                        {subItem.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="md:hidden text-orange-600">
          <button onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <ul className="bg-white shadow-md md:hidden">
          {navItems.map((item) => (
            <li key={item.id} className="border-b border-orange-200">
              {item.link ? (
                <Link
                  to={item.link}
                  className="block px-4 py-3 hover:text-orange-900"
                  onClick={toggleMobileMenu} 
                >
                  {item.name}
                </Link>
              ) : (
                <>
                  <button
                    className="w-full text-left px-4 py-3 flex justify-between items-center"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.id ? null : item.id) 
                    }
                  >
                    {item.name} {item.dropdown && <ExpandMore />}
                  </button>
                  {item.dropdown && openDropdown === item.id && (
                    <ul className="bg-orange-50">
                      {item.dropdown.map((subItem, index) => (
                        <li key={index} className="px-6 py-2 hover:bg-orange-100">
                          <Link
                            to={subItem.link}
                            className="text-orange-700 hover:text-orange-900 block"
                            onClick={toggleMobileMenu} 
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
