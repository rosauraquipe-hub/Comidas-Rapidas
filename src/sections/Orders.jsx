import React from "react";
import "./Orders.css";

export default function Orders() {
  return (
    <section   id= "pedidos" className="pedidos-bg">
      <h2 className="orders-title">Sección de Pedidos</h2>
      <div className="grupo-cartas">
        
        <div className="carta rojo">
          <h3 className="titulo">PIDE ONLINE Y RECOGE</h3>
          <div className="caja-img">
            <img src="/imagenes/online.jpeg" alt="Icono Local" className="img-local" />
          </div>
          <p className="texto">Realiza tu pedido en línea y recógelo en nuestra tienda.</p>
          <button className="btn btn-blanco">PIDE AHORA</button>
        </div>

        <div className="carta amarillo">
          <h3 className="titulo oscuro">DOMICILIOS EN RIOHACHA</h3>
          <div className="caja-img">
            <img src="/imagenes/domicilio.jpeg" alt="Icono Moto" className="img-moto" />
          </div>
          <p className="texto oscuro">Entregas rápidas y seguras en toda la ciudad.</p>
          <button className="btn btn-ws">SOLICITAR DOMICILIO</button>
        </div>

      </div>
    </section>
  );
}