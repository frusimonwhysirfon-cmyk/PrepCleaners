import React from 'react'

export default function App(){
  return (
    <div>
      <header className="header">
        <img src="/prepcleaners-logo.png" alt="PrepCleaners" style={{width:120, display:'block', margin:'0 auto 12px'}} />
        <h1 style={{margin:0}}>PrepCleaners</h1>
        <p style={{marginTop:8}}>Professional Residential & Commercial Cleaning in Montreal</p>
      </header>

      <nav>
        <a href="#about" style={{color:'#0a6cf1',fontWeight:600}}>About</a>
        <a href="#residential" style={{color:'#0a6cf1',fontWeight:600}}>Residential</a>
        <a href="#commercial" style={{color:'#0a6cf1',fontWeight:600}}>Commercial</a>
        <a href="#pricing" style={{color:'#0a6cf1',fontWeight:600}}>Pricing</a>
        <a href="#contact" style={{color:'#0a6cf1',fontWeight:600}}>Contact</a>
        <a href="#booking" style={{color:'#0a6cf1',fontWeight:600}}>Booking</a>
      </nav>

      <main className="container">
        <section id="about" style={{marginBottom:24}}>
          <h2 style={{color:'#0a6cf1'}}>About PrepCleaners</h2>
          <div className="card">
            <p>PrepCleaners provides high-quality residential and commercial cleaning services in Montreal. We focus on professionalism, reliability, and customer satisfaction.</p>
          </div>
        </section>

        <section id="residential" style={{marginBottom:24}}>
          <h2 style={{color:'#0a6cf1'}}>Residential Cleaning</h2>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:16}}>
            <div className="card"><h3>Standard Cleaning</h3><p>Perfect for weekly or biweekly cleaning needs.</p></div>
            <div className="card"><h3>Deep Cleaning</h3><p>Top-to-bottom cleaning for a fresh start.</p></div>
            <div className="card"><h3>Move-In/Move-Out</h3><p>Ideal for apartments and new homes.</p></div>
          </div>
        </section>

        <section id="commercial" style={{marginBottom:24}}>
          <h2 style={{color:'#0a6cf1'}}>Commercial Cleaning</h2>
          <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:16}}>
            <div className="card"><h3>Office Cleaning</h3><p>Daily, weekly, or monthly cleaning plans.</p></div>
            <div className="card"><h3>Retail & Storefront</h3><p>Keep your business shining for customers.</p></div>
            <div className="card"><h3>Industrial & Warehouse</h3><p>Safe, efficient cleaning for workspaces.</p></div>
          </div>
        </section>

        <section id="pricing" style={{marginBottom:24}}>
          <h2 style={{color:'#0a6cf1'}}>Pricing</h2>
          <div className="card">
            <table style={{width:'100%',borderCollapse:'collapse'}}>
              <tbody>
                <tr><td style={{padding:10,borderBottom:'1px solid #eee'}}>Standard Cleaning</td><td style={{padding:10,borderBottom:'1px solid #eee'}}>$80 – $150</td></tr>
                <tr><td style={{padding:10,borderBottom:'1px solid #eee'}}>Deep Cleaning</td><td style={{padding:10,borderBottom:'1px solid #eee'}}>$150 – $280</td></tr>
                <tr><td style={{padding:10,borderBottom:'1px solid #eee'}}>Move-In/Move-Out</td><td style={{padding:10,borderBottom:'1px solid #eee'}}>$180 – $350</td></tr>
                <tr><td style={{padding:10}}>Commercial Cleaning</td><td style={{padding:10}}>$40/hr</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="contact" style={{marginBottom:24}}>
          <h2 style={{color:'#0a6cf1'}}>Contact Us</h2>
          <div className="card">
            <p><strong>Phone 1:</strong> +1 (368) 299-4509</p>
            <p><strong>Phone 2:</strong> +1 (438) 454-2896</p>
            <p><strong>Email:</strong> <a href="mailto:hmwofoh@gmail.com">hmwofoh@gmail.com</a></p>
            <p><strong>Service Area:</strong> Montreal, QC</p>
            <a href="https://wa.me/13682994509" style={{display:'inline-block',marginTop:12}}><button className="btn">Chat on WhatsApp</button></a>
          </div>
        </section>

        <section id="booking" style={{marginBottom:24}}>
          <h2 style={{color:'#0a6cf1'}}>Book a Cleaning</h2>
          <div className="card">
            <!-- Booking form posts to Formspree; replace FORM_ID with your Formspree form id -->
            <form action="https://formspree.io/f/FORM_ID" method="POST" style={{display:'grid',gap:12}}>
              <input name="name" type="text" placeholder="Your Name" required style={{padding:10,borderRadius:8,border:'1px solid #ddd'}}/>
              <input name="phone" type="text" placeholder="Phone Number" required style={{padding:10,borderRadius:8,border:'1px solid #ddd'}}/>
              <input name="_replyto" type="email" placeholder="Email" required style={{padding:10,borderRadius:8,border:'1px solid #ddd'}}/>
              <select name="service" style={{padding:10,borderRadius:8,border:'1px solid #ddd'}}>
                <option>Standard Cleaning</option>
                <option>Deep Cleaning</option>
                <option>Move-In/Move-Out</option>
                <option>Commercial Cleaning</option>
              </select>
              <input name="date" type="date" style={{padding:10,borderRadius:8,border:'1px solid #ddd'}}/>
              <button type="submit" className="btn">Submit Booking</button>
            </form>
            <p style={{marginTop:10,fontSize:14,color:'#666'}}>To receive bookings by email, sign up at Formspree and replace FORM_ID in the form action with your form ID.</p>
          </div>
        </section>

        <footer style={{textAlign:'center',padding:24,color:'#888'}}>
          © 2025 PrepCleaners — All Rights Reserved
        </footer>
      </main>
    </div>
  )
}
