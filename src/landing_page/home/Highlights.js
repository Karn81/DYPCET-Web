import React from 'react';

function Highlights() {
  return (
    <section className="py-5 bg-white" >
      <div className="container text-center" style= {{backgroundColor: '#f1f1f1ff', width:'100%', padding:'90px', borderRadius:'25px'}}>
        <p className="lead mb-2">Earn Bachelors in Engineering, and get ready to help</p>
        <h2 className="mb-3" style={{color:'#0b3b6f', fontWeight:700}}>solve the world's greatest challenges</h2>
        <p className="text-muted mb-4">Roll up your sleeves and work alongside with brightest students, recognized teachers and expert industry partners.</p>

        <div className="mb-4">
          <h6 className="mb-1" style={{fontWeight:700}}>DTE CODE : 6250</h6>
          <p className="mb-0">D.Y. Patil College of Engineering &amp; Technology<br/>Kasaba Bawada, Kolhapur.<br/><strong>An Autonomous Institute</strong></p>
          <small className="text-muted">Approved by AICTE, DTE-Govt of Maharashtra and affiliated to Shivaji University</small>
        </div>

        <div className="row mt-5 justify-content-center text-center">
          <div className="col-6 col-sm-4 col-md-2 mb-4">
            <div className="mb-2" style={{fontSize:30,color:'#6c757d'}}>📶</div>
            <div className="small text-muted">Internet Wifi</div>
          </div>

          <div className="col-6 col-sm-4 col-md-2 mb-4">
            <div className="mb-2" style={{fontSize:30,color:'#6c757d'}}>🏨</div>
            <div className="small text-muted">Hostel</div>
          </div>

          <div className="col-6 col-sm-4 col-md-2 mb-4">
            <div className="mb-2" style={{fontSize:30,color:'#6c757d'}}>👩‍🏫</div>
            <div className="small text-muted">Qualified Staff</div>
          </div>

          <div className="col-6 col-sm-4 col-md-2 mb-4">
            <div className="mb-2" style={{fontSize:30,color:'#6c757d'}}>🤝</div>
            <div className="small text-muted">100% Placement Assistance</div>
          </div>

          <div className="col-6 col-sm-4 col-md-2 mb-4">
            <div className="mb-2" style={{fontSize:30,color:'#6c757d'}}>🎓</div>
            <div className="small text-muted">University Toppers</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Highlights;
