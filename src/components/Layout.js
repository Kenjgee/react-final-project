import { useState } from "react";
import { Outlet } from "react-router-dom";
import Nav from "./Nav";

export default function Layout() {
  const [searchData, setSearchData] = useState([]);
  const [query, setQuery] = useState("");

  return (
    <>
      <Nav setSearchData={setSearchData} setQuery={setQuery} />
      <Outlet context={{ searchData, query }} />
      <footer>
        <p>Created by Simplified. Powered by OMDBapi.</p>
      </footer>
    </>
  );
}