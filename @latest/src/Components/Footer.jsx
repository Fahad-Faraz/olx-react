import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faFacebook,
  faYoutube,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons"; 

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-text">
          <h3>Find amazing deals on the go.</h3>
          <a href="#" className="download-link">
            Download OLX app now!
          </a>
        </div>
        <div className="footer-apps">
          <img className="olx-mob"
            src="https://www.olx.com.pk/assets/olx-mobile-app.dfa5b83f01c6e269aca19a3faff716a6.webp"
            alt="OLX App"
          />
          <div className="store-buttons">
            <img
              src="https://www.olx.com.pk/assets/iconAppStoreEN_noinline.a731d99c8218d6faa0e83a6d038d08e8.svg"
              alt="App Store"
            />
            <img
              src="https://www.olx.com.pk/assets/iconGooglePlayEN_noinline.9892833785b26dd5896b7c70b089f684.svg"
              alt="Google Play"
            />
            <img
              src="https://www.olx.com.pk/assets/iconAppGallery_noinline.6092a9d739c77147c884f1f7ab3f1771.svg"
              alt="App Gallery"
            />
          </div>
        </div>
      </div>

      <div className="footer-middle">
        <div className="footer-col">
          <h4>Popular Categories</h4>
          <ul>
            <li>Cars</li>
            <li>Flats for rent</li>
            <li>Mobile Phones</li>
            <li>Jobs</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Trending Searches</h4>
          <ul>
            <li>Bikes</li>
            <li>Watches</li>
            <li>Books</li>
            <li>Dogs</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>About Us</h4>
          <ul>
            <li>About Dubizzle Group</li>
            <li>OLX Blog</li>
            <li>Contact Us</li>
            <li>OLX for Businesses</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>OLX</h4>
          <ul>
            <li>Help</li>
            <li>Sitemap</li>
            <li>Terms of use</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-col follow-us">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <FontAwesomeIcon icon={faXTwitter} />
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faYoutube} />
            <FontAwesomeIcon icon={faInstagram} />
          </div>
          <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
         ↑ Back to top
        </button>

        </div>
      </div>

      <div className="footer-bottom">
        <p>Classifieds in Pakistan. © 2006–2025 OLX</p>
      </div>
    </footer>
  );
}
