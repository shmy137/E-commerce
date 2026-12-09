
import React from "react";

function Search({ search, setSearch, placeholder = "Search..." }) {
  return (
    <div className="w-full md:w-80">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

export default Search;
