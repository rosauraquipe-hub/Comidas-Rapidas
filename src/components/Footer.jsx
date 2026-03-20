import React from 'react';
import './Footer.css';
//import { FaWhatsapp, FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="pie-pagina">
      <div className="contenedor-footer">

        {/* Columna mapa */}
        <div className="columna-mapa">
          <h2 className="logo-footer">
            RAPID<span>RICO</span>
          </h2>

          <div className="mapa-rio">
            <img 
              src="https://via.placeholder.com/300x150?text=Mapa+Riohacha" 
              alt="Mapa de ubicación en Riohacha de RapidRico" 
            />
          </div>

          <p className="metodos-pago">
            Pagas con tarjeta o efectivo
          </p>
        </div>

        {/* Columna información */}
        <div className="columna-info">

          <div className="item-contacto">
            <span className="icono">📍</span>
            <div className="texto-contacto">
              <p><strong>Riohacha</strong></p>
              <p>10:00 a.m. - 12:00 p.m.</p>
            </div>
          </div>

          <div className="item-contacto">
            <span className="icono">📍</span>
            <div className="texto-contacto">
              <p><strong>Maicao</strong></p>
              <p>10:00 a.m. - 8:00 p.m.</p>
              <p>3:00 p.m. - 10:00 p.m.</p>
            </div>
          </div>

          <div className="item-contacto">
            <span className="icono">📞</span>
            <a href="tel:3007801030">3007801030</a>
          </div>

          <div className="item-contacto">
            <span className="icono">✉️</span>
            <a href="mailto:hola@rapidrico.com">hola@rapidrico.com</a>
          </div>

        </div>

        {/* Columna redes */}
        <div className="columna-social">
          <p className="orgullo">Hecho con orgullo en Colombia 🇨🇴</p>

          <div className="iconos-redes">
            <FaWhatsapp className="red-social" />
            <FaInstagram className="red-social" />
            <FaFacebook className="red-social" />
            <FaYoutube className="red-social" />
          </div>
        </div>

      </div>

      <div className="barra-inferior">
        <p>Envíos solo en Riohacha y zonas aledañas</p>
      </div>
    </footer>
  );
};

export default Footer;