// Encabezado, cierre y barra de pedido móvil de la home.

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { FiMail, FiArrowUp, FiArrowRight } from "react-icons/fi";
import logo from "../../assets/logo-cumbre.webp";
import { WHATSAPP_NUMBER, formatCOP, whatsappUrl } from "../../data/catalog";
import { FretBand, Microtext } from "./Security";
import { trackAttrs } from "./OrderStub";
import { openConsent } from "../../consent";
import { ONLINE_PAYMENTS, useCart } from "../../cart";
import CartPanel from "./CartPanel";

const NAV = [
  { href: "#proceso", label: "Proceso" },
  { href: "#finca", label: "Finca" },
  { href: "#especial", label: "Regalos" },
];

/**
 * En la home los enlaces son anclas; en otras rutas (recetario) apuntan a la
 * home con su ancla. `current` marca la sección activa del menú.
 */
export function SiteHeader({ onHome = true, current = null, skipTo = "#serie-pedido", skipLabel = "Saltar al pedido" }) {
  const [open, setOpen] = useState(false);
  const prefix = onHome ? "" : "/";
  const cart = useCart();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip-link" href={skipTo}>
        {skipLabel}
      </a>
      <div className="site-header-inner">
        <a className="site-logo" href={onHome ? "#serie" : "/"} aria-label="Cumbre Café, inicio">
          <img src={logo} alt="" width="411" height="184" />
        </a>

        <nav className="site-nav" aria-label="Principal">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={prefix + n.href}>{n.label}</a>
              </li>
            ))}
            <li>
              <Link to="/recetas-cafe" aria-current={current === "recetas" ? "page" : undefined}>
                Recetas
              </Link>
            </li>
            <li>
              <Link to="/emprende" aria-current={current === "emprende" ? "page" : undefined}>
                Emprende
              </Link>
            </li>
          </ul>
        </nav>

        {cart.count > 0 ? (
          <button type="button" className="header-order is-cart" onClick={cart.open}>
            Pedido <span className="header-count num">{cart.count}</span>
            <span className="sr-only"> {cart.count === 1 ? "producto" : "productos"}: ver tu pedido</span>
          </button>
        ) : (
          <a className="header-order" href={prefix + "#serie-pedido"}>
            Pedir<span className="sr-only"> café: ir al formulario de pedido</span>
          </a>
        )}
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
        </button>
      </div>

      <CartPanel />
      <nav id="mobile-nav" className={`mobile-nav ${open ? "is-open" : ""}`} aria-label="Principal móvil" hidden={!open}>
        <ul>
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={prefix + n.href} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              to="/recetas-cafe"
              aria-current={current === "recetas" ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              Recetas
            </Link>
          </li>
          <li>
            <Link to="/emprende" aria-current={current === "emprende" ? "page" : undefined} onClick={() => setOpen(false)}>
              Emprende
            </Link>
          </li>
          <li>
            <a className="mobile-nav-order" href={prefix + "#serie-pedido"} onClick={() => setOpen(false)}>
              Pedir café
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

/**
 * Barra fija en móvil mientras el precio y el botón del desprendible no están en pantalla:
 * antes de llegar a ellos (en un teléfono quedan bajo el primer pantallazo) y después de pasarlos.
 */
export function MobileOrderBar({ serie, order }) {
  const [show, setShow] = useState(false);
  const out = Boolean(order && order.out);

  useEffect(() => {
    const wrap = document.getElementById("serie-pedido");
    const target = (wrap && wrap.querySelector(".stub-price")) || wrap;
    const especial = document.getElementById("especial");
    if (!target || !("IntersectionObserver" in window)) return undefined;
    let stubHidden = false;
    let inFormats = false;
    const update = () => setShow(stubHidden && !inFormats);
    const io = new IntersectionObserver(
      ([entry]) => {
        stubHidden = !entry.isIntersecting;
        update();
      },
      { threshold: 0, rootMargin: "0px 0px -72px 0px" }
    );
    io.observe(target);
    // En Formatos y regalos cada producto tiene su propio "Pedir": la barra no compite con ellos.
    const io2 =
      especial &&
      new IntersectionObserver(
        ([entry]) => {
          inFormats = entry.isIntersecting;
          update();
        },
        { rootMargin: "0px 0px -35% 0px" }
      );
    io2 && io2.observe(especial);
    return () => {
      io.disconnect();
      io2 && io2.disconnect();
    };
  }, [out]);

  // Agotado: la barra no ofrece pedirlo (el desprendible ya muestra el aviso)
  if (!order || order.out) return null;
  // Sin molienda, el botón lleva al selector; con un pedido ya abierto, ofrece reabrirlo.
  const onClick = (e) => {
    if (!order.ready) {
      e.preventDefault();
      order.requestGrind("barra_movil");
      return;
    }
    order.markOpened();
  };
  // Con pago en línea, o con productos ya en el pedido, la barra suma este café y abre el pedido
  // completo en vez de mandar a WhatsApp solo el café en pantalla.
  const buyButton = (ONLINE_PAYMENTS || order.inCart > 0) && (
    <button
      type="button"
      className="order-bar-button"
      tabIndex={show ? 0 : -1}
      onClick={() => order.buy("barra_movil")}
    >
      {!order.ready
        ? "Elegir molienda"
        : ONLINE_PAYMENTS
          ? "Pedir y pagar"
          : order.thisInCart
            ? `Enviar pedido (${order.inCart})`
            : `Sumar al pedido (${order.inCart + 1})`}
      {order.ready ? <FiArrowRight aria-hidden="true" /> : null}
      <span className="sr-only">: {serie.name}</span>
    </button>
  );
  return (
    <div className={`order-bar ${show ? "is-visible" : ""}`} data-ink={serie.ink} aria-hidden={!show}>
      <span className="order-bar-text">
        <span className="order-bar-serial">{serie.name}</span> · {order.size.label} · {formatCOP(order.size.price)}
        <span className={`order-bar-grind ${order.ready ? "" : "is-missing"}`}>
          {order.opened ? "Abierto en WhatsApp, falta enviarlo" : order.grindLabel || "Falta elegir la molienda"}
        </span>
      </span>
      {buyButton || (
      <a
        className="order-bar-button"
        href={order.href}
        target={order.ready ? "_blank" : undefined}
        rel={order.ready ? "noopener noreferrer" : undefined}
        tabIndex={show ? 0 : -1}
        onClick={onClick}
        {...trackAttrs({ source: "barra_movil", ...order.track })}
      >
        {order.ready && <IoLogoWhatsapp aria-hidden="true" />}
        {!order.ready ? "Elegir molienda" : order.opened ? "Reabrir" : "Pedir"}
        <span className="sr-only"> {serie.name} por WhatsApp</span>
      </a>
      )}
    </div>
  );
}

export function RecetarioBand({ count }) {
  return (
    <section className="recetario" aria-labelledby="recetario-title">
      <FretBand className="section-fret" kind="box" />
      <div className="recetario-inner">
        <h2 id="recetario-title" className="recetario-title">
          Recetario
        </h2>
        <p className="recetario-copy">
          {count} recetas para preparar tu café en casa: de un colado tradicional a un espresso tonic.
        </p>
        <Link className="recetario-link" to="/recetas-cafe">
          Abrir el recetario
        </Link>
      </div>
      {/* La oferta de marca propia vive en /emprende; aquí, solo la puerta de entrada */}
      <div className="recetario-inner is-emprende" id="emprende">
        <h2 className="recetario-title">Emprende</h2>
        <p className="recetario-copy">
          Vende nuestro café con tu propia marca: te lo enviamos en bolsas sin marca, con mejor precio por volumen.
        </p>
        <Link className="recetario-link" to="/emprende">
          Ver cómo funciona
        </Link>
      </div>
    </section>
  );
}

/**
 * `sell=false` en las páginas de un pedido (pago, seguimiento, reseña): quien llega ahí ya compró,
 * así que el pie no le vuelve a vender; solo deja los datos de contacto.
 */
export function SiteFooter({ onHome = true, sell = true }) {
  const generic = whatsappUrl([
    "¡Hola, Cumbre Café! Quiero hacer un pedido. ¿Me ayudan a elegir proceso y presentación?",
  ]);
  return (
    <footer className={`site-footer ${sell ? "" : "is-quiet"}`} id="contacto">
      <FretBand className="section-fret" kind="key" />
      <div className="site-footer-inner">
        {sell && (
        <div className="footer-cta">
          <h2 className="footer-title">¿No sabes cuál elegir?</h2>
          <p>Cuéntanos cómo preparas tu café y te recomendamos el lote y la molienda.</p>
          <a className="tear-button" href={generic} target="_blank" rel="noopener noreferrer">
            <IoLogoWhatsapp aria-hidden="true" className="tear-button-icon" />
            <span>Escribir por WhatsApp</span>
          </a>
        </div>
        )}

        <dl className="footer-fine">
          <div>
            <dt>WhatsApp</dt>
            <dd>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                +57 321 636 3596
              </a>
            </dd>
          </div>
          <div>
            <dt>Correo</dt>
            <dd>
              <a href="mailto:cafesaboracampo@gmail.com">
                <FiMail aria-hidden="true" /> cafesaboracampo@gmail.com
              </a>
            </dd>
          </div>
          <div>
            <dt>Origen</dt>
            <dd>Mistrató, Risaralda, Colombia</dd>
          </div>
          <div>
            <dt>Redes</dt>
            <dd className="socials">
              <a href="https://www.instagram.com/cumbre.cafe" target="_blank" rel="noopener noreferrer">
                <FaInstagram aria-hidden="true" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/share/EbvUVP2UEw1mPXbG/?mibextid=qi2Omg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF aria-hidden="true" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="https://www.tiktok.com/@cumbre.caf?_t=8ovh16QRai6&_r=1" target="_blank" rel="noopener noreferrer">
                <FaTiktok aria-hidden="true" />
                <span className="sr-only">TikTok</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <Microtext className="footer-micro" text="CUMBRE CAFÉ CAFÉ DE ESPECIALIDAD MISTRATÓ RISARALDA COLOMBIA" />
      <div className="footer-legal">
        <p className="footer-privacy">
          <Link to="/privacidad">Privacidad y cookies</Link>
          <button type="button" onClick={openConsent}>
            Configurar cookies
          </button>
        </p>
        <p>
          Cumbre Café · Café de especialidad de productor · {ONLINE_PAYMENTS ? "Pago en línea o por WhatsApp" : "Pedidos por WhatsApp"} · Envíos a toda Colombia ·{" "}
          {new Date().getFullYear()}
        </p>
        <a href={onHome ? "#serie" : "#top"} className="to-top">
          <FiArrowUp aria-hidden="true" /> Volver arriba
        </a>
      </div>
    </footer>
  );
}
