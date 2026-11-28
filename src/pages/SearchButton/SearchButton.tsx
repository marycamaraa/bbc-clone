import "./SearchButton.css";
import { Search } from "lucide-react";

function SearchButton() {
  return (
    <main className="main-content">
      <div className="content-container">
        <form className="search-form" action="action_page.php">
          <input
            type="text"
            className="search-input"
            placeholder="Search the BBC"
            name="search"
          />
          <button type="button" className="search-button" aria-label="search">
            Seach
            <Search className="search-icon" size={20} aria-hidden="true" />
          </button>
        </form>
      </div>
    </main>
  );
}

export default SearchButton;
