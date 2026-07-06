import Admin from "./components/Admin";
import Income from "./components/Income";
import Spending from "./components/Spending";
import Stats from "./components/Stats";
// import logo from '@images/logo.png';
import { Routes, Route, Navigate } from "react-router-dom";

const features = [
  {
    title: "npm run start",
    description: "Run the React app in development mode with live reloading.",
  },
  {
    title: "npm run build",
    description:
      "Bundles the React app for deployment in production environment.",
  },
  {
    title: "npm run inline",
    description: "Inline all CSS and JS in a single minfied file.",
  },
];

const App = () => (
  <Routes>
    <Route path="/" element={<Income />} />

    <Route path="/income" element={<Income />} />

    <Route path="/spending" element={<Spending />} />

    <Route path="/stats" element={<Stats />} />

    <Route path="/quantri" element={<Admin />} />
  </Routes>
);

export default App;
