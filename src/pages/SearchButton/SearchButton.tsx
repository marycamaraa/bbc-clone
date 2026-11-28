import "./SearchButton.css";
import { Search } from "lucide-react";

function SearchButton() {
  return (
    <main className="main-content">
      <div className="content-container">
        <form className="main-search-form" action="action_page.php">
          <div className="search-feild">
            <Search className="field-icon" size={20} aria-hidden="true" />
            <input
              type="text"
              className="search-input"
              placeholder="Search the BBC"
              name="Search"
            />
          </div>
          <button type="button" className="search-button" aria-label="search">
            Search
          </button>
        </form>
      </div>
    </main>
  );
}

export default SearchButton;
