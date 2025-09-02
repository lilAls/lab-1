import React from 'react';
import './Header.css';
import imageLogo from '../../../styles/images/t-crypto_white.png'

const Header = ({ title, subtitle }) => {
  return (
    <div className="header">
      <img src={imageLogo} alt="T-crypto" className='logo' />
      <div className="header-content">
        {/* {subtitle && <p>{subtitle}</p>} */}
      </div>
    </div>
  );
};

export default Header;