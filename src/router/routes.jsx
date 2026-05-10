import { createRoutesFromElements, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import About from "../pages/About";
import Home from "../pages/Home";
import Portfolio from "../pages/Portfolio";

const routes = createRoutesFromElements(
  <Route path="/" element={<MainLayout />}>
    <Route index element={<Home />} />
    <Route path="about" element={<About />} />
    <Route path="portfolio" element={<Portfolio />} />

    <Route path="*" element={<div>Not Found</div>} />
  </Route>,
);

export default routes;
