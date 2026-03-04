import { useEffect, useState } from "react";
import Item from "./Item";
import "./App.css";

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.nasa.gov/planetary/apod?count=5&api_key=DEMO_KEY")
      .then((response) => response.json())
      .then((data) => {
        setImages(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <h1>🚀 Space Explorer - NASA Gallery</h1>
      {loading ? (
  <p>Loading space images...</p>
) : (
  <div className="cards-container">
    {images.map((item, index) => (
      <Item key={index} data={item} />
    ))}
  </div>
)}
    </div>
  );
}

export default App;