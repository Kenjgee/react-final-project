import { useState } from "react";
import { Outlet } from "react-router-dom";
import Nav from "./Nav";

export default function Layout() {
  const [searchData, setSearchData] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <>
      <Nav
        setSearchData={setSearchData}
        setQuery={setQuery}
        setLoading={setLoading}
      />
      <Outlet context={{ searchData, query, loading }} />
      <footer>
        <p>© 2026 Simplified Flix — Ken Gaudioso, class project.</p>
      </footer>
    </>
  );
}
