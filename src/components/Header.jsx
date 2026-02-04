import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <>
      <header className="bcbs-header">
        {/* Row 1: Utility Bar */}
        <div className="utility-bar">
          <div className="utility-left">
            <span>Providers</span>
            <span style={{ fontSize: '0.7rem', transform: 'rotate(90deg)', display: 'inline-block' }}>›</span>
          </div>
          <div className="utility-right">
            <a className="utility-link">Find A Doctor</a>
            <a className="utility-link">Rx Tools</a>
            <a className="utility-link">Contact</a>
            <a className="utility-link">Bill Pay</a>

            <div className="search-box">
              <input type="text" placeholder="search" />
              <svg className="search-icon" viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#005eb8' }}>
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>

            <div className="login-area">
              <svg className="login-icon" viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span>Log In</span>
            </div>
          </div>
        </div>

        {/* Row 2: Logo Bar */}
        <div className="logo-bar">
          <div className="logo-container">
            {/* Official BCBSND Logo */}
            <svg version="1.1" className="BCBSND-LOGO" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="130.7px" height="42.9px" viewBox="0 0 130.7 42.9" style={{ enableBackground: 'new 0 0 130.7 42.9' }} xmlSpace="preserve">
              <style type="text/css">
                {`
                  .BCBSND-LOGO .st0{fill:#0092CF !important; stroke:none !important;}
                  .BCBSND-LOGO .st1{fill:#FFFFFF !important;}
                  .BCBSND-LOGO .st2{fill:#0092CF !important;stroke:#0092CF !important;stroke-width:0.2027 !important;stroke-linecap:square !important;stroke-miterlimit:2 !important;}
                  .BCBSND-LOGO .st3{fill:none !important;stroke:#0092CF !important;stroke-width:0.7277 !important;}
                  .BCBSND-LOGO .st4{fill:#636467 !important;}
                  .BCBSND-LOGO .st5{fill:none !important;stroke:#0092CF !important;stroke-width:0.2607 !important;}
                `}
              </style>
              <g>
                <g>
                  <g>
                    <g>
                      <path className="st0" d="M52.3,7.4c6.9,0,12.1-2.8,12.1-2.8s8.8,21.7-12.1,34.4C31.3,26.2,40.1,4.6,40.1,4.6S45.3,7.4,52.3,7.4z"></path>
                    </g>
                    <g>
                      <polygon className="st0" points="0,14.1 9.5,14.1 9.5,4.6 24.3,4.6 24.3,14.1 33.8,14.1 33.8,28.8 24.3,28.8 24.3,38.4 9.5,38.4 9.5,28.8 0,28.8"></polygon>
                    </g>
                    <g>
                      <g>
                        <path className="st1" d="M16.9,13.3c0.7,0,1.3,0.6,1.3,1.3c0,0.4-0.2,0.8-0.5,1.1l-0.3,0.4c-0.1,0.1-0.1,0.3-0.1,0.4c0,0.5,0.4,1,1,1l6.8,0c-1.5-3.1-4.6-5.2-8.3-5.2l0,0c-3.6,0-6.8,2.1-8.3,5.2l6.8,0c0.6,0,1-0.5,1-1c0-0.1,0-0.3-0.1-0.4l-0.3-0.4c-0.3-0.2-0.5-0.6-0.5-1.1C15.6,13.9,16.2,13.3,16.9,13.3L16.9,13.3z"></path>
                      </g>
                      <g>
                        <path className="st1" d="M15.4,20.8c0.1-0.2,0.2-0.4,0.2-0.6c0-0.7-0.5-1.2-1.2-1.2l-6.1-0.5c-0.3,1-0.5,2-0.5,3c0,2.9,1.3,5.5,3.5,7.2L15.4,20.8z"></path>
                      </g>
                      <g>
                        <path className="st1" d="M18.4,20.8c-0.1-0.2-0.1-0.4-0.1-0.6c0-0.7,0.5-1.2,1.2-1.2l6.1-0.5c0.3,1,0.5,2,0.5,3c0,2.9,1.3,5.5-3.5,7.2L18.4,20.8z"></path>
                      </g>
                      <g>
                        <path className="st1" d="M16.9,22.1l5,7.1c-1.4,0.9-3.1,1.5-5,1.5v0c-1.8,0-3.5-0.5-5-1.5L16.9,22.1L16.9,22.1z"></path>
                      </g>
                    </g>
                    <g>
                      <g>
                        <path className="st0" d="M9.2,19.8C9,20.3,9,20.9,9,21.5c0,1.9,0.7,3.7,1.8,5.1l3.3-6.3L9.2,19.8z"></path>
                      </g>
                      <g>
                        <path className="st0" d="M22.8,16.2c-0.9-1-2.1-1.8-3.5-2.3l0.1,0c0.1,0.2,0.1,0.5,0.1,0.8c0,0.6-0.2,1.1-0.5,1.5L22.8,16.2z"></path>
                      </g>
                      <g>
                        <path className="st0" d="M11,16.2c0.9-1,2.1-1.8,3.5-2.3l0-0.1c-0.1,0.3-0.1,0.5-0.1,0.8c0,0.6,0.2,1.1,0.5,1.5L11,16.2z"></path>
                      </g>
                      <g>
                        <path className="st0" d="M24.6,19.8c0.1,0.5,0.2,1.1,0.2,1.6c0,1.9-0.7,3.7-1.8,5.1l-3.3-6.3L24.6,19.8z"></path>
                      </g>
                      <g>
                        <path className="st0" d="M16.9,24.3l3.1,4.4c-1,0.4-2,0.6-3.1,0.6v0c-1.1,0-2.1-0.2-3.1-0.6L16.9,24.3L16.9,24.3z"></path>
                      </g>
                    </g>
                    <g>
                      <path className="st1" d="M52.3,36C68.5,25.9,63,7.9,63,7.9s-4.8,1.9-10.7,1.9c-5.9,0-10.7-1.9-10.7-1.9S36,25.9,52.3,36z"></path>
                    </g>
                    <g>
                      <path className="st0" d="M52.3,34.4C66.4,25.1,62,9.6,62,9.6s-4.7,1.5-9.7,1.5c-5,0-9.7-1.5-9.7-1.5S38.2,25.1,52.3,34.4z"></path>
                    </g>
                    <path className="st1" d="M53.2,26.2c0,0,0.1,0,0.2,0c0,0,1.3-0.4,1.4-1.5c0.1-1.1-0.7-1.6-0.7-1.6c-0.7-0.3-1.8-0.2-2.7-0.3c0,0-0.3,0-0.4-0.2c-0.1-0.1-0.1-0.3,0.1-0.4c0,0,0.1,0,0-0.1c0-0.1-0.2-1-0.5-1.5c-0.3,0.2-0.5,0.5-0.7,0.9C49,23.6,51.2,24,51.2,24c0.6,0.2,1.3,0.2,1.9,0.2c0,0,0.4,0,0.4,0.4c0,0,0,0.2-0.2,0.3c0,0-0.1,0-0.1,0.2C53.2,25.1,53.2,26.2,53.2,26.2L53.2,26.2z"></path>
                    <path className="st1" d="M53.1,30.8c0,0.1,0.1,0.1,0.1,0.1c0.5-0.3,1-1.2,1-1.2c0.7-1.9-1.6-2.2-2.7-3c0,0-0.1-0.2,0.1-0.2c0,0,0.1-0.1,0.1-0.2c0-0.1-0.1-0.9-0.1-0.9c0-0.4-0.1-0.3-0.1-0.3c-0.1,0-0.2,0.1-0.2,0.1c-0.7,0.5-0.9,1-0.9,1c-0.6,1.8,1.5,2.1,2.6,2.8c0,0,0.1,0.1,0.2,0.4c0.1,0.2,0,1.4,0,1.4L53.1,30.8z"></path>
                    <path className="st1" d="M50.8,31.4c-0.1,0.9,0.4,1.1,0.4,1.1c0.3,0.2,0.3-0.2,0.3-0.2c-0.1-0.7,0.4-1.1,0.4-1.1l-0.1-1c0-0.2-0.2,0-0.2,0S50.9,30.5,50.8,31.4z"></path>
                    <path className="st1" d="M47.6,14.1c0.2-0.3,0.7-0.6,1.1-0.8l0.1,0c1.2-0.3,2.6-0.2,3.3,1c-0.5,0.8-1.7-0.4-2.2,0.4l1.6,0.6c-0.5,0.5-1.3,0.1-1.8-0.1l-0.1,0c-0.3-0.1-0.6,0-0.7,0.3c-0.1,0.2,0,0.3,0,0.5l0,0.1c0,0,0,0,0,0l0.1,0.1c2,1.5,6.4,0.2,6.5,3.5c0,0,0.1,0.7-0.4,1.4c-0.4,0.5-1,0.8-1.6,0.9c-0.2,0.1-0.2,0-0.2,0s0-1.7,0-1.7c0-0.1,0.1-0.1,0.1-0.1c0.4,0,0.4-0.3,0.4-0.3c0.1-0.7-0.5-0.7-1-0.7c-0.7-0.1-0.6,0-2.3-0.3c-1.7-0.3-2.5-1-2.5-1S46.1,16.3,47.6,14.1z"></path>
                    <path className="st1" d="M51.2,20.8c-0.1-0.3-0.2-0.6-0.3-0.8c0,0-0.2-0.4,0.1-0.5c0,0,0.1-0.1,0.1-0.3c0,0,0-0.1,0.1-0.1c0.1,0,1.1,0.2,1.8,0.2c0.2,0,0.2,0.1,0.2,0.1l-0.1,3c0,0,0,0.1-0.1,0.1c0,0-1.3,0-1.3-0.1c0,0-0.1,0-0.1-0.1C51.5,22.4,51.6,22,51.2,20.8z"></path>
                    <path className="st1" d="M53.8,16.4c0.7-0.6,1.4-1.6,2.2-2.1c0-0.3-0.1-0.5-0.1-0.7c-1.1-0.7-1.6,0.8-2.5,1c-0.3-0.2-0.1-0.7-0.1-1c0.2-1.1-1-1.2-1.7-1.3c0,0-0.3-0.1-0.3,0.2c0,0.3,0,0.4,0,0.6c0,0,0.8,0.3,1.2,1.2c0,0,0,0.3-0.4,0.6l0,0c0.2,0.2,0.7,0.2,1,0.2c0,0,0.1-0.1,0.1-0.1c0.1-0.1,0.1,0,0.1,0l0,0.3c-0.3,0.1-1,0-1.4-0.2c0.4,0.7-0.9,0.4-0.8,1l0,0.5c0,0,0,0.1,0.1,0.1c0.1,0,0.8,0.1,1.9,0.3c0,0,0.1,0,0.2-0.1c0-0.1,0.2-0.3,0.3-0.4L53.8,16.4z"></path>
                    <path className="st1" d="M52,24.4c0,0,0.5,0.1,0.8,0.1c0,0,0.2,0,0.2,0.2l-0.1,2.4c0,0-0.1,0.1-0.1,0c-0.1,0-0.6-0.3-0.7-0.4c-0.1-0.1-0.1-0.1-0.2-0.2c0-0.2-0.1-2-0.1-2S51.8,24.4,52,24.4z"></path>
                    <path className="st1" d="M52.1,28.9c0,0,0.3,0.1,0.6,0.4c0,0,0.1,0.1,0.1,0.3l-0.1,3.3c0,0,0,0-0.1,0.1c0,0-0.4,0-0.4,0s-0.1,0-0.1-0.1C52.2,32.9,52,29,52.1,28.9C52,29,52,28.8,52.1,28.9z"></path>
                    <g>
                      <path className="st2" d="M51.1,13.8c-0.2,0.1-0.8,0.3-0.7-0.1L51.1,13.8z"></path>
                    </g>
                    <g>
                      <path className="st3" d="M27.1,37"></path>
                    </g>
                  </g>
                  <g>
                    <path className="st4" d="M101.3,32.8L90.4,18.5v14.3h-4.9V10.3h4.6l10.6,13.9V10.3h4.9v22.5H101.3z"></path>
                    <path className="st4" d="M118.8,32.8H110V10.3h8.8c7.1,0,12,4.9,12,11.2v0.1C130.7,27.9,125.8,32.8,118.8,32.8z M125.6,21.6c0-4-2.7-6.8-6.8-6.8h-3.8v13.6h3.8C122.8,28.4,125.6,25.6,125.6,21.6L125.6,21.6z"></path>
                  </g>
                  <rect x="74.6" className="st4" width="0.6" height="42.9"></rect>
                </g>
                <g>
                  <g>
                    <path className="st5" d="M28,34.9c-0.9,0-1.7,0.7-1.7,1.7c0,0.9,0.7,1.7,1.7,1.7c0.9,0,1.7-0.7,1.7-1.7C29.6,35.7,28.9,34.9,28,34.9z"></path>
                    <path className="st5" d="M28,36.6"></path>
                  </g>
                  <path className="st0" d="M27.4,37.5h-0.3v-2h0.9c0.3,0,0.7,0.1,0.7,0.5c0,0.3-0.2,0.4-0.3,0.5c0.1,0,0.2,0.1,0.2,0.4l0,0.4c0,0.1,0,0.2,0.1,0.2v0h-0.3c0-0.1,0-0.4,0-0.5c0-0.2,0-0.4-0.4-0.4h-0.7V37.5z M27.4,36.5h0.6c0.2,0,0.4-0.1,0.4-0.3c0-0.3-0.2-0.3-0.4-0.3h-0.7V36.5z"></path>
                </g>
                <g>
                  <g>
                    <path className="st5" d="M62.2,34.9c-0.9,0-1.7,0.7-1.7,1.7c0,0.9,0.7,1.7,1.7,1.7c0.9,0,1.7-0.7,1.7-1.7C63.9,35.7,63.1,34.9,62.2,34.9z"></path>
                    <path className="st5" d="M62.2,36.6"></path>
                  </g>
                  <path className="st0" d="M61.7,37.5h-0.3v-2h0.9c0.3,0,0.7,0.1,0.7,0.5c0,0.3-0.2,0.4-0.3,0.5c0.1,0,0.2,0.1,0.2,0.4l0,0.4c0,0.1,0,0.2,0.1,0.2v0h-0.3c0-0.1,0-0.4,0-0.5c0-0.2,0-0.4-0.4-0.4h-0.7V37.5z M61.7,36.5h0.6c0.2,0,0.4-0.1,0.4-0.3c0-0.3-0.2-0.3-0.4-0.3h-0.7V36.5z"></path>
                </g>
              </g>
            </svg>
          </div>
        </div>

        {/* Row 3: Navigation Bar */}
        <div className="nav-bar">
          <ul className="nav-list">
            <li className="nav-item">
              Policies & Prior Authorization <span className="nav-arrow">›</span>
            </li>
            <li className="nav-item">
              Eligibility & Claims <span className="nav-arrow">›</span>
            </li>
            <li className="nav-item">
              News & Resources <span className="nav-arrow">›</span>
            </li>
            <li className="nav-item">
              Programs <span className="nav-arrow">›</span>
            </li>
            <li className="nav-item">
              Credentialing <span className="nav-arrow">›</span>
            </li>
            <li className="nav-item">
              Medicaid Expansion <span className="nav-arrow">›</span>
            </li>
          </ul>
        </div>
      </header>

      {/* Breadcrumbs - Placed below header, functionally part of layout */}
      <div className="breadcrumb-bar">
        <span className="breadcrumb-item">Provider</span>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">Eligibility & Claims</span>
      </div>
    </>
  );
};

export default Header;
