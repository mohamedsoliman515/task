import { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [open, setOpen] = useState(false);

  const [error, setError] = useState("");

  const wrapperRef = useRef(null);

  //  Debounce
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setOpen(false);
      return;
    }

    const timer = setTimeout(() => {
      fetchData();
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  //Fetch Products Data
  async function fetchData() {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(
        `https://dummyjson.com/products/search?q=${query}&select=id,title&limit=20`
      );

      setResults(res.data.products);
      setOpen(true);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }

  //  Close on click outside the Dropdown
  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // Handle Keyboard Navigation
  function handleKeyDown(e) {
    if (!open) return;

    if (e.key === "ArrowDown") {
      setActiveIndex((prev) => (prev + 1) % results.length);
    }

    if (e.key === "ArrowUp") {
      setActiveIndex((prev) => (prev === 0 ? results.length - 1 : prev - 1));
    }

    if (e.key === "Enter" && activeIndex >= 0) {
      setQuery(results[activeIndex].title);
      setOpen(false);
    }

    if (e.key === "Escape") {
      setOpen(false);
    }
  }

  // Highlight Match
  function highlight(text) {
    const regex = new RegExp(`(${query})`, "gi");
    return {
      __html: text.replace(regex, "<span class='text-red-400'>$1</span>"),
    };
  }

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md mx-auto mt-10">
      <input
        type="text"
        placeholder="Search ..."
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {/* Loading */}
      {loading && (
        <div className="absolute right-3 top-2 animate-spin w-5 h-5 border-2 border-gray-300 border-t-blue-600 rounded-full"></div>
      )}

      {/* Dropdown */}
      {open && results.length > 0 && (
        <div className="absolute mt-1 w-full bg-white shadow-lg rounded-lg border border-gray-200 max-h-64 overflow-auto z-50">
          {/* Error */}
          {error && <p className="p-3 text-red-600">{error}</p>}

          {/* Empty results */}
          {!loading && results.length === 0 && (
            <p className="p-3 text-gray-500">No Products found</p>
          )}

          {/* Results */}
          {results.map((item, index) => (
            <div
              key={item.id}
              onClick={() => {
                setQuery(item.title);
                setOpen(false);
              }}
              className={`p-3 cursor-pointer ${
                index === activeIndex ? "bg-blue-100" : "hover:bg-gray-500"
              }`}
            >
              <span dangerouslySetInnerHTML={highlight(item.title)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
