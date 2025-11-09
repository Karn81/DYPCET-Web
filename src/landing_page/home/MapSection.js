import React from 'react';

function MapSection() {
  const mapQuery = encodeURIComponent('D.Y. Patil College of Engineering and Technology Kasaba Bawada Kolhapur');
  const src = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h3 className="h5 text-center mb-3" style={{color:'#0b3b6f'}}>Our Location</h3>
        <p className="text-center text-muted mb-4">D.Y. Patil College of Engineering &amp; Technology — Kasaba Bawada, Kolhapur</p>

        <div className="ratio ratio-16x9" style={{maxWidth: '100%', height: '500px', borderRadius: "15px", overflow: 'hidden'}}>
          <iframe
            title="DYPATIL College Location"
            src={src}
            style={{border:0}}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default MapSection;
