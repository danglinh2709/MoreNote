import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  const [keyword, setKeyword] = useState("");

  return (
    <div className="search-bar">
      <input
        className="search-input"
        placeholder="Search notes..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <button className="search-btn" onClick={() => onSearch(keyword)}>
        Search
      </button>
    </div>
  );
}

export default SearchBar;
