// Red de seguridad: si una pantalla falla al dibujarse, el cliente ve una salida
// (recargar o escribir por WhatsApp) en lugar de una página en blanco.

import { Component } from "react";
import { whatsappUrl } from "../data/catalog";
import "../styles/billete.css";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.error("Cumbre Café: error al dibujar la página", error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    const help = whatsappUrl([
      `¡Hola, Cumbre Café! La página ${window.location.pathname} no cargó bien. ¿Me ayudan con mi pedido?`,
    ]);
    return (
      <div className="bt eb" data-ink="violet">
        <main className="eb-ticket" role="alert">
          <p className="eb-kicker">Cumbre Café</p>
          <h1 className="eb-title">Esta página no cargó bien</h1>
          <p className="eb-line">Fue un error nuestro. Recarga la página o escríbenos y te atendemos por WhatsApp.</p>
          <div className="eb-actions">
            <button type="button" className="tear-button" onClick={() => window.location.reload()}>
              Recargar la página
            </button>
            <a className="eb-link" href={help} target="_blank" rel="noopener noreferrer">
              Escribir por WhatsApp
            </a>
          </div>
        </main>
      </div>
    );
  }
}
