import React, { useState } from "react";
import { Input } from "./ui/input";
import { useNavigate } from "react-router-dom";
import { RouteSearch } from "@/helpers/RouteName";

const SearchBox = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState();
  const getInput = (e) => {
    setQuery(e.target.value);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(RouteSearch(query));
  };
  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-amber/20 to-transparent rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-300"></div>
        <Input
          name="q"
          onInput={getInput}
          placeholder="Search here..."
          className="w-full h-10 md:h-12 rounded-full bg-white/10 border-brand-amber/30 text-brand-light placeholder:text-brand-light/60 backdrop-blur-md transition-all duration-300 focus:border-brand-amber focus:bg-white/15 focus:shadow-lg focus:shadow-brand-amber/20 pr-12 text-sm md:text-base"
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-brand-amber/60 group-focus-within:text-brand-amber transition-colors duration-300">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 md:w-5 md:h-5"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>
      </div>
    </form>
  );
};

export default SearchBox;
