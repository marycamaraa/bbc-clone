import "./MoreNavbar.css";

function MoreNavbar() {
  return (
    <div className="section-navbar bitesize-container">
      <div className="section-navbar-inner">
        <div className="section-navbar-title">BITESIZE</div>
      </div>

      <div className="section-navbar-divider"></div>

      <div className="section-navbar-inner">
        <ul className="section-navbar-links">
          <li>Home</li>
          <li>Learn</li>
          <li>Study Support</li>
          <li>Careers</li>
          <li>Teachers</li>
          <li>Parents </li>
          <li>Trending</li>
          <li>MyBitesize</li>
          <li className="section-navbar-more">
          </li>
        </ul>
      </div>
    </div>
  );
}

export default MoreNavbar;
