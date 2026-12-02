import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
import MovieDetails from "./components/MovieDetails";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/:imdbID", element: <MovieDetails /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}