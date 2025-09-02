import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faCaretUp, faCaretDown, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";


export default function Header() {
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState("Pakistan");

  const locations = [
    "Lahore, Punjab",
    "Karachi, Sindh",
    "Islamabad, Capital city",
    "Rawalpindi, Punjab",
    "Faisalabad, Punjab",
    "Abbottabad, Khyber Pakhtoonkhwa",
    "Abdulhakim, Punjab",
    "Ali Pur, Punjab",
  ];

  return (
    <header className="Olx-container">
    
      <div className="Olx-header">
        <div className="Olx-left">
          <img
            src="https://logos-world.net/wp-content/uploads/2022/04/OLX-Logo.png"
            className="Olx-icon"
          />

          <a href="#" className="olx-link">
            <img
              src="https://www.olx.com.pk/assets/iconMotors.6bf280165e43e55b173d0a53551e2bfb.png"
              className="Olx-icon"
            />
            Motors
          </a>

          <a href="#" className="olx-link">
            <img
              src="https://www.olx.com.pk/assets/iconProperty.d09c6d2e3621f900c17c9e8330a1a37b.png"
              className="Olx-icon"
            />
            Property
          </a>
        </div>

        <div className="olx-right">
          <a href="#" className="login">
            Login
          </a>
          <button className="sell-btn">+ SELL</button>
        </div>
      </div>
    
      <div className="searchbar">
      
        <div className="dropdown">
          <div
            className="dropdown-header"
            onClick={() => setOpen((prev) => !prev)}
          >
            <FontAwesomeIcon icon={faLocationDot}  style={{ marginRight: "5px", color:"#3A77FF" }} />
            {location}
            {open ? (
              <FontAwesomeIcon icon={faCaretUp} style={{ marginLeft: "200px" }} />
            ) : (
              <FontAwesomeIcon icon={faCaretDown}  style={{ marginLeft: "200px" }} />
            )}
          </div>

          {open && (
            <div className="dropdown-menu">
              <p className="see-all">See all in Pakistan</p>
              <hr />
              <h4>Popular</h4>
              {locations.map((loc) => (
                <p
                  key={loc}
                  onClick={() => {
                    setLocation(loc);
                    setOpen(false);
                  }}
                  className="location-item"
                >
                  {loc}
                </p>
              ))}
            </div>
          )}
        </div>

        <input type="text"placeholder="Find Cars, Mobile Phones and more..." className="search-input"/>
        <button className="search-btn"><FontAwesomeIcon icon={faMagnifyingGlass} style={{ marginRight: "5px" }} /> Search

      </button>
      </div>
    </header>
  );
}
