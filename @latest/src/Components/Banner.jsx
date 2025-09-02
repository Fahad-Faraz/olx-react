
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown, faCaretUp } from "@fortawesome/free-solid-svg-icons";

export default function Banner() {
  const [open, setOpen] = useState(false);

  return (
    <div className="banner-section">
      
      <nav className="category-nav">
        <a href="#"className="all-cat"onClick={(e) => {e.preventDefault();setOpen(!open); }} >
          All Categories{" "}
          <FontAwesomeIcon icon={open ? faCaretUp : faCaretDown} />
        </a>
        <a href="#">Mobile Phones</a>
        <a href="#">Cars</a>
        <a href="#">Motorcycles</a>
        <a href="#">Houses</a>
        <a href="#">Video-Audios</a>
        <a href="#">Tablets</a>
        <a href="#">Land & Plots</a>
      </nav>

    
      {open && (
        <div className="all-cat-dropdown">
          <div className="category-column">
            <h4>Mobiles</h4>
            <a href="#">Mobile Phones</a>
            <a href="#">Accessories</a>
            <a href="#">Smart Watches</a>
            <a href="#">Tablets</a>
            <a href="#">Landline Phones</a>
          </div>

          <div className="category-column">
            <h4>Vehicles</h4>
            <a href="#">Cars</a>
            <a href="#">Spare Parts</a>
            <a href="#">Cars Accessories</a>
            <a href="#">Car Care</a>
            <a href="#">Buses, Vans & Trucks</a>
            <a href="#">Rickshaw & Chingchi</a>
            <a href="#">Tractors & Trailers</a>
            <a href="#">Oil & Lubricants</a>
            <a href="#">Cars on Installments</a>
          </div>

          <div className="category-column">
            <h4>Bikes</h4>
            <a href="#">Motorcycles</a>
            <a href="#">Bicycles</a>
            <a href="#">Spare Parts</a>
            <a href="#">Scooters</a>
            <a href="#">Bikes Accessories</a>
            <a href="#">ATV & Quads</a>
            <a href="#">Bike Care</a>
          </div>

          <div className="category-column">
            <h4>Jobs</h4>
            <a href="#">Other Jobs</a>
            <a href="#">Online</a>
            <a href="#">Part Time</a>
            <a href="#">Sales</a>
            <a href="#">Restaurants & Hospitality</a>
            <a href="#">Marketing</a>
            <a href="#">Education</a>
            <a href="#">Customer Service</a>
            <a href="#">Domestic Staff</a>
            <a href="#">Medical</a>
            <a href="#">Delivery Riders</a>
            <a href="#">Accounting & Finance</a>
            <a href="#">IT & Networking</a>
            <a href="#">Graphic Design</a>
            <a href="#">Hotels & Tourism</a>
            <a href="#">Clerical & Administration</a>
          </div>

                    <div className="category-column">
            <h4>Jobs</h4>
            <a href="#">Hens</a>
            <a href="#">Cats</a>
            <a href="#">Parrots</a>
            <a href="#">petfood & Accessories</a>
            <a href="#">Dogs</a>
            <a href="#">pigeons</a>
            <a href="#">Owl</a>
            <a href="#">Cow</a>
            <a href="#">fish</a>
            <a href="#">Rabit</a>
            <a href="#">Duck</a>
            <a href="#">Fertile Egg</a>
            <a href="#">Other Birds</a>
            <a href="#">Doves</a>
            <a href="#">Peacock</a>
            <a href="#">Horses</a>
          </div>

          

          <div className="category-column">
            <h4>Furniture & Home Decor</h4>
            <a href="#">Sofa & Chairs</a>
            <a href="#">Beds & Wardrobes</a>
            <a href="#">Other Household Items</a>
            <a href="#">Tables & Dining</a>
            <a href="#">Office Furniture</a>
            <a href="#">Home Decoration</a>
            <a href="#">Garden & Outdoor</a>
            <a href="#">Painting & Mirrors</a>
            <a href="#">Rugs & Carpets</a>
            <a href="#">Curtains & Blinds</a>
            <a href="#">Home DIY & Renovations</a>
            <a href="#">Bathroom Accessories</a>
            <a href="#">Lighting</a>
          </div>
        </div>
      )}

    
      <div className="banner-container">
        <div className="banner">
          <img
            src="https://images.olx.com.pk/thumbnails/560615302-800x600.webp"
            alt="Azaadi Sale Banner"
          />
        </div>
        <div className="banner">
          <img
            src="https://images.olx.com.pk/thumbnails/562931224-800x600.webp"
            alt="Revive Banner"
          />
        </div>
      </div>

      <div className="image-banner">
        <div className="mobile">
          <img src="https://www.olx.com.pk/assets/mobiles.73f961c6ad58605c032eb7c2cf12aeaa.png"/>
          <p>Mobiles</p>
        </div>
        <div className="mobile">
          <img src="https://www.olx.com.pk/assets/vehicles.354a5ebfb7f21e87991a277dd4b40f4b.png"/>
          <p>Vehicle</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/property-for-sale.69b01e8dafc182fa3bd469d0ed4fc801.png"/>
          <p>Property for sale</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/property-for-rent.49f99cc528b9b88da4f33fbe1f0b3346.png"/>
          <p>Mobiles</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/electronics-home-appliances.0a30101e6fd7d9ccc8cd6b85b9b44cee.png"/>
          <p>Poroperty for rent</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/electronics-home-appliances.0a30101e6fd7d9ccc8cd6b85b9b44cee.png"/>
          <p>Electronics Home</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/bikes.0a5064ae987f3bd72801b7bc2c3b6e02.png"/>
          <p>Bikes</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/business-industrial-agriculture.2ec28979a1bde0183c777a0ce51b37c6.png"/>
          <p>Bussiness, Industrial</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/services.23d8eb1535f319324813848887961a59.png"/>
          <p>Services</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/jobs.dc882b8ff65e94850cc12f5abd605420.png"/>
          <p>Jobs</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/animals.476fa9caaf88a12dfbcd6db4c8c6f17a.png"/>
          <p>Animals</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/furniture-home-decor.47a1998de5f4a8a9e84702dcb40bb313.png"/>
          <p>Furniture & Home Decor</p>
        </div>
          <div className="mobile">
          <img src="https://www.olx.com.pk/assets/books-sports-hobbies.9406daf905b451fa283048652f414054.png"/>
          <p>Books</p>
        </div>
      
      </div>
    </div>
  );
}

