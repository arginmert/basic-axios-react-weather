import React, { useState } from "react";
import "./SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const [sendCity, SetSendCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sendCity.trim() !== "") {
      onSearch(sendCity);
      SetSendCity("");
    }
  };

  return (
    <form className="search" onSubmit={handleSubmit}>
      <div className="search_wrapper">
        <input
          value={sendCity}
          onChange={(e) => SetSendCity(e.target.value)}
          type="text"
          placeholder="Şehir Giriniz..."
          className="search_field"
        />
        <button type="submit" className="search_icon">
          Ara
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
