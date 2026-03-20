import React from "react";
import { useState } from "react";
import { galleryData } from "../data/gallery";

import "./Gallery.css";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="galeria" className="gallery-section">
      <h2 className="gallery-title">Galería de Comidas</h2>

      <div className="gallery-grid">
        {galleryData &&
          galleryData.map((imgItem) => (
            <div key={imgItem.id} className="gallery-item">
              <img
                src={imgItem.src}
                alt="Comida deliciosa"
                onClick={() => setSelected(imgItem.src)}
              />
            </div>
          ))}
      </div>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <img src={selected} alt="Ampliada" className="lightbox-img" />
          <span className="close">&times;</span>
        </div>
      )}
    </section>
  );
}