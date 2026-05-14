<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>A&L Cleaning Services</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    body {
      background: #ffffff;
      color: #1e293b;
      line-height: 1.6;
    }

    header {
      position: sticky;
      top: 0;
      background: white;
      padding: 15px 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #fbcfe8;
      z-index: 1000;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .logo img {
      width: 70px;
      height: 70px;
      border-radius: 50%;
      object-fit: cover;
    }

    .logo h1 {
      color: #0f172a;
      font-size: 28px;
    }

    .logo p {
      color: #ec4899;
      font-size: 14px;
    }

    nav a {
      text-decoration: none;
      color: #0f172a;
      margin-left: 25px;
      font-weight: bold;
    }

    nav a:hover {
      color: #ec4899;
    }

    .hero {
      min-height: 90vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 80px 5%;
      background: linear-gradient(to bottom right, #eff6ff, #fff1f2);
      flex-wrap: wrap;
      gap: 50px;
    }

    .hero-text {
      max-width: 550px;
    }

    .hero-text h2 {
      font-size: 56px;
      color: #0f172a;
      margin-bottom: 20px;
    }

    .hero-text p {
      font-size: 18px;
      color: #475569;
      margin-bottom: 30px;
    }

    .buttons a {
      display: inline-block;
      padding: 14px 28px;
      border-radius: 14px;
      text-decoration: none;
      margin-right: 15px;
      font-weight: bold;
    }

    .btn-primary {
      background: #0f172a;
      color: white;
    }

    .btn-secondary {
      border: 2px solid #ec4899;
      color: #ec4899;
    }

    .hero-image img {
      width: 400px;
      max-width: 100%;
      border-radius: 30px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    }

    section {
      padding: 100px 5%;
    }

    .section-title {
      text-align: center;
      margin-bottom: 50px;
    }

    .section-title h3 {
      font-size: 42px;
      color: #0f172a;
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 30px;
    }

    .card {
      background: #fff;
      padding: 35px;
      border-radius: 24px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.06);
      border: 1px solid #fbcfe8;
    }

    .card h4 {
      margin-bottom: 15px;
      color: #0f172a;
      font-size: 24px;
    }

    .pricing {
      background: linear-gradient(to bottom right, #fff1f2, #eff6ff);
    }

    .price {
      color: #ec4899;
      font-size: 48px;
      font-weight: bold;
      margin: 20px 0;
    }

    .contact-boxes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 25px;
      margin-top: 40px;
    }

    .contact-box {
      padding: 30px;
      border-radius: 24px;
      background: #f8fafc;
      border: 1px solid #dbeafe;
      text-align: center;
    }

    footer {
      background: #0f172a;
      color: white;
      text-align: center;
      padding: 30px;
    }

    @media (max-width: 768px) {
      .hero-text h2 {
        font-size: 40px;
      }

      nav {
        display: none;
      }
    }
  </style>
</head>
<body>

  <header>
    <div class="logo">
      <img src="logo.jpeg" alt="A&L Cleaning Logo">
      <div>
        <h1>A&L Cleaning</h1>
        <p>Clean Spaces, Better Places</p>
      </div>
    </div>

    <nav>
      <a href="#home">Home</a>
      <a href="#services">Services</a>
      <a href="#pricing">Pricing</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <section class="hero" id="home">
    <div class="hero-text">
      <h2>Professional Cleaning You Can Trust</h2>
      <p>
        Reliable, detailed, and trusted cleaning services for homes,
        apartments, offices, and rentals.
      </p>

      <div class="buttons">
        <a href="#pricing" class="btn-primary">View Pricing</a>
        <a href="#contact" class="btn-secondary">Get a Free Quote</a>
      </div>
    </div>

    <div class="hero-image">
      <img src="logo.jpeg" alt="A&L Cleaning Services">
    </div>
  </section>

  <section id="services">
    <div class="section-title">
      <h3>Our Services</h3>
      <p>You can update these services anytime.</p>
    </div>

    <div class="cards">
      <div class="card">
        <h4>Residential Cleaning</h4>
        <p>Professional home cleaning services tailored to your needs.</p>
      </div>

      <div class="card">
        <h4>Deep Cleaning</h4>
        <p>Detailed top-to-bottom cleaning for every room.</p>
      </div>

      <div class="card">
        <h4>Move-In / Move-Out</h4>
        <p>Perfect for apartments, houses, and rental properties.</p>
      </div>
    </div>
  </section>

  <section class="pricing" id="pricing">
    <div class="section-title">
      <h3>Pricing</h3>
      <p>Flexible pricing based on your cleaning needs.</p>
    </div>

    <div class="cards">
      <div class="card">
        <h4>Basic Clean</h4>
        <div class="price">$120+</div>
        <p>Weekly or bi-weekly standard cleaning.</p>
      </div>

      <div class="card">
        <h4>Deep Clean</h4>
        <div class="price">$250+</div>
        <p>Full detailed cleaning for kitchens, bathrooms, and living spaces.</p>
      </div>

      <div class="card">
        <h4>Move In / Out</h4>
        <div class="price">$300+</div>
        <p>Complete move-in or move-out cleaning services.</p>
      </div>
    </div>
  </section>

  <section id="contact">
    <div class="section-title">
      <h3>Contact Us</h3>
      <p>Reach out today for a free estimate.</p>
    </div>

    <div class="contact-boxes">
      <div class="contact-box">
        <h4>Phone</h4>
        <p>(555) 555-5555</p>
      </div>

      <div class="contact-box">
        <h4>Email</h4>
        <p>info@alcleaning.com</p>
      </div>

      <div class="contact-box">
        <h4>Hours</h4>
        <p>Mon - Sat: 8AM - 6PM</p>
      </div>
    </div>
  </section>

  <footer>
    <p>© 2026 A&L Cleaning Services. All rights reserved.</p>
  </footer>

</body>
</html>
