import React from "react";
import { Link } from "react-router-dom";


function Navbar() {
  return (
    <header>
      {/* Top utility bar */}
      <div className="bg-dark text-light small">
        <div className="container d-flex justify-content-end py-1 gap-3">
          <a href="/e-inventory" className="text-light text-decoration-none">DYPCET E-INVENTORY</a>
          <a href="/citizens-charter" className="text-light text-decoration-none">CITIZEN'S CHARTER</a>
          <a href="/grievance" className="text-light text-decoration-none">ONLINE STUDENT GRIEVANCE REDRESSAL</a>
          <a href="/contact" className="text-light text-decoration-none">CONTACT</a>
        </div>
      </div>

      {/* Middle header with logo */}
      <div className="bg-primary text-white">
        <div className="container py-4">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-none d-md-block" style={{flex:1}}></div>

            <div className="text-center" style={{flex:2}}>
              <img src="./images/footerLogo.png" alt="D.Y. Patil College logo" style={{height:80, width:110 }} className="mb-2"/>
              <div className="d-none d-lg-block">
                <h2 className="h5 mb-0">DYPATIL COLLEGE OF ENGINEERING &amp; TECHNOLOGY</h2>
                <small>Kasaba Bawada, Kolhapur</small>
              </div>
            </div>

            <div className="d-none d-md-flex align-items-center justify-content-end" style={{flex:1, gap:12}}>
              {/* placeholder badges/icons */}
              <img src="https://www.nacworld.org.in/assets/images/logo-black.png" alt="NAAC" style={{ width:250, backgroundColor: 'transparent'}} />
              <img src="https://www.nbaind.org/images/logo.png" alt="NBA" style={{ width:250, backgroundColor: 'transparent'}} />
              {/* <img src="./images/nba.png" alt="NBA" style={{height:40, opacity:0.95}} /> */}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom navigation row */}
      <nav className="navbar navbar-expand-lg navbar-dark" style={{backgroundColor:'#0b3b6f'}}>
        <div className="container">
          <Link className="navbar-brand d-lg-none" to="/">
            <img src="/images/footerLogo.png" alt="logo" style={{height:40}} />
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item"><Link className="nav-link active px-3" to="/">Home</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/about">About Us</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/academics">Academics</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/exam-cell">Exam Cell</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/research">Research</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/department">Department</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/admission">Admission</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/campus-life">Campus Life</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/facilities">Facilities</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/placement">Placement</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/e-office">e-office</Link></li>
              <li className="nav-item"><Link className="nav-link px-3" to="/career">Career</Link></li>
            </ul>
          </div>
        </div>
      </nav>

      <style>{`
        .bg-primary { background-color: #0f4b7d !important; }
        .navbar-dark .navbar-nav .nav-link.active { background: rgba(255,255,255,0.08); border-radius: 4px; }
        .navbar-nav .nav-link { color: rgba(255,255,255,0.95) !important; }
        .small a { margin-left: 1rem; margin-right: 1rem; }
      `}</style>
    </header>
  );
}

export default Navbar;
