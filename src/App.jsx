import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import LocationList from "./components/LocationList";
import LocationDetails from "./components/LocationDetails";

function App() {
  return (
    <div>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<LocationList />} />
          <Route path="/locations/:id" element={<LocationDetails />} />
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
