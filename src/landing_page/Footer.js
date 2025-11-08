import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white py-5">
      <div className="container">
        <div className="row gy-4">
          {/* Quick Links */}
          <div className="col-lg-3 col-md-6">
            <h5 className="mb-4 text-primary">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/about" className="text-white text-decoration-none hover-opacity">About</a>
              </li>
              <li className="mb-2">
                <a href="/internal-committee" className="text-white text-decoration-none hover-opacity">Internal Committee</a>
              </li>
              <li className="mb-2">
                <a href="/admission" className="text-white text-decoration-none hover-opacity">Admission</a>
              </li>
              <li className="mb-2">
                <a href="/alumni" className="text-white text-decoration-none hover-opacity">Alumni</a>
              </li>
            </ul>
          </div>

          {/* Academic Links */}
          <div className="col-lg-3 col-md-6">
            <h5 className="mb-4 text-primary">Academics</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/departments" className="text-white text-decoration-none hover-opacity">Departments</a>
              </li>
              <li className="mb-2">
                <a href="/training-placement" className="text-white text-decoration-none hover-opacity">Training &amp; Placement</a>
              </li>
              <li className="mb-2">
                <a href="/culture" className="text-white text-decoration-none hover-opacity">Campus Culture</a>
              </li>
              <li className="mb-2">
                <a href="/application-form" className="text-white text-decoration-none hover-opacity">Application Form</a>
              </li>
            </ul>
          </div>

          {/* Logo */}
          <div className="col-lg-3 col-md-6 text-center">
            <img 
              src="./images/footerLogo.png" 
              className="img-fluid mb-4" 
              style={{ maxWidth: "180px" }} 
              alt="D.Y. Patil College logo" 
            />
          </div>

          {/* Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h5 className="mb-4 text-primary">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-3">
                <strong>Address:</strong><br />
                D.Y. Patil College of Engineering and Technology,<br />
                Kasaba Bawda
              </li>
              <li className="mb-2">
                <strong>Email:</strong><br />
                <a href="mailto:info.dypcet@dypgroup.edu.in" className="text-white text-decoration-none">info.dypcet@dypgroup.edu.in</a>
              </li>
              <li className="mb-2">
                <strong>Tel:</strong><br />
                0231-2601431/32/33
              </li>
              <li className="mb-2">
                <strong>Careers:</strong><br />
                <a href="mailto:career.dypcet@dypgroup.edu.in" className="text-white text-decoration-none">career.dypcet@dypgroup.edu.in</a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4" />

        {/* Bottom Section */}
        <div className="row text-center">
          <div className="col-12">
            <p className="mb-2">Approved by AICTE, DTE - Govt. of Maharashtra &amp; Affiliated to Shivaji University</p>
            <p className="mb-2">© 2025 DYP Group. All rights reserved.</p>
            <p className="small text-muted">Last Updated: September 26, 2025</p>
          </div>
        </div>
      </div>

      <style jsx="true">{`
        .hover-opacity:hover {
          opacity: 0.8;
          transition: opacity 0.2s ease;
        }
        footer {
          border-top: 4px solid #0d6efd;
        }
      `}</style>
    </footer>
  );
}

export default Footer;