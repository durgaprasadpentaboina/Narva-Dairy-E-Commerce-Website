import { Link } from "react-router-dom";
import "./Home.css";
import milk from "./1.jpg";
import m1 from "./milkbottle1.png"
import c1 from "./curd.png"
import g1 from "./ghee.png"

export default function App() {
  return (
    <>
      {/* HERO SECTION CONTAINER */}
      <div className="heroContainer">
        <div className="overlay"></div>
        {/* Navbar */}
          <div className="navbar">
            <div className="navbarh1">
              <h1 className="navh1">NARVA DAIRY </h1>
            </div>
          <nav className="navitems">
            <a href="#home" className="item">HOME</a>
            <a href="#products" className="item">PRODUCTS</a>
            <a href="#contact" className="item">CONTACT</a>
          </nav>
            <nav className="rightnav">
              <Link to="/login" className="rightnavitems">Login</Link>
              <a className="rightnavitems">/</a>
              <Link to="/register" className="rightnavitems">Register</Link>
            </nav>
          </div>
        {/* Hero */}
        <section className="hero" id="home">
          <div className="heroText">
            <h1>Fresh Milk</h1>
            <p>
              100% natural healthy cow milk directly from farms.
              Fresh every morning with rich nutrition and taste.
            </p>
            <button>SHOP NOW</button>
          </div>
          <div className="heroImage">
            <img src={milk} alt="milk" className="milkimg" />
          </div>
        </section>
      </div>

      {/* PRODUCTS SECTION */}
      <section className="products" id="products">

        <h1 className="productTitle">Our Featured Products</h1>

        <div className="productContainer">

          <div className="productCard">
            <img src={m1} alt="milk" />
            <h2>buffalo milk</h2>
            <p>Pure organic farm fresh milk.</p>
            <button>Buy Now</button>
          </div>

          <div className="productCard">
            <img src={c1} alt="milk" />
            <h2>Curd</h2>
            <p>Healthy nutritious natural milk.</p>
            <button>Buy Now</button>
          </div>

          <div className="productCard">
            <img src={g1} alt="milk" />
            <h2>Organic Ghee</h2>
            <p>Fresh dairy products directly from farms.</p>
            <button>Buy Now</button>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact" id="contact">
        <h1 className="contactTitle">Contact Us</h1>
          <div className="contactContainer">
            <div className="contactInfo">
              <h2>NARVA DAIRY</h2>
                <p>
                Fresh organic milk directly from our village farms with
                pure quality and healthy nutrition.
                </p>  
                  <p><strong>Phone:</strong> +91 7675944130</p>
                  <p><strong>Email:</strong> narvadairy@gmail.com</p>
                  <p><strong>Location:</strong> Telangana, India</p>

            </div>
          </div>
      </section>
      {/* FOOTER */}
      <footer className="footer">
        <h2>NARVA DAIRY</h2>
          <p>Fresh • Healthy • Organic</p>
          <p className="footerCopy">
          © 2026 Narva Farms. All Rights Reserved.
          </p>
      </footer>
    </>
  );
}