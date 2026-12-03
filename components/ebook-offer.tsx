import Image from "next/image";
import { ArrowDown, CalendarHeart, Gift, HeartHandshake, MessageCircle, ShieldCheck, TrafficCone } from "lucide-react";
import {
  EBOOK_BONUSES,
  EBOOK_MAIN,
  EBOOK_PRICE_OFFER,
  EBOOK_PRICE_REGULAR,
  EBOOK_TOTAL_PAGES,
  formatClp,
  getEbookSavings,
  getEbookWhatsappUrl,
} from "@/lib/ebook-offer";

const BENEFITS = [
  { icon: CalendarHeart, text: "Ideas para cada mes, del nacimiento a los 12 meses" },
  { icon: HeartHandshake, text: "Juego en la rutina real: muda, baño, paseo" },
  { icon: TrafficCone, text: "Señales claras para pausar y consultar" },
];

export function EbookOffer() {
  const savings = getEbookSavings();
  const pieces = [EBOOK_MAIN, ...EBOOK_BONUSES];

  return (
    <section className="section ebook-offer" id="ebook" aria-labelledby="ebook-offer-title">
      <div className="shell">
        <div className="ebook-offer__panel">
          <div className="ebook-offer__visual">
            <div className="ebook-offer__stack">
              {EBOOK_BONUSES.map((bonus, index) => (
                <div key={bonus.label} className={`ebook-offer__bonus-cover ebook-offer__bonus-cover--${index + 1}`}>
                  <Image src={bonus.image} alt="" width={480} height={679} sizes="(max-width: 640px) 34vw, 170px" />
                </div>
              ))}
              <div className="ebook-offer__main-cover">
                <Image src={EBOOK_MAIN.image} alt={EBOOK_MAIN.alt} width={720} height={1018} sizes="(max-width: 640px) 58vw, 300px" />
              </div>
            </div>
            <p className="ebook-offer__seal"><strong>+3</strong><span>bonus de regalo</span></p>
          </div>

          <div className="ebook-offer__copy">
            <p className="eyebrow">Ebook + 3 bonus · primer año del bebé</p>
            <h2 id="ebook-offer-title">Estimular y conectar, <em>sin agobio.</em></h2>
            <p className="ebook-offer__lead">Ideas simples para jugar y acompañar el desarrollo de tu bebé en su primer año, pensadas para la vida real y con la tranquilidad de saber cuándo bajar el ritmo.</p>

            <a className="ebook-offer__quick" href="#ebook-comprar">
              <s><span className="sr-only">Precio normal: </span>{formatClp(EBOOK_PRICE_REGULAR)}</s>
              <strong><span className="sr-only">Precio con descuento: </span>{formatClp(EBOOK_PRICE_OFFER)}</strong>
              <span>Ir a comprar <ArrowDown size={15} aria-hidden="true" /></span>
            </a>

            <ul className="ebook-offer__benefits">
              {BENEFITS.map(({ icon: Icon, text }) => <li key={text}><Icon size={18} aria-hidden="true" /> {text}</li>)}
            </ul>

            <h3 className="ebook-offer__includes-title">Lo que recibes</h3>
            <ol className="ebook-offer__includes">
              {pieces.map((piece, index) => (
                <li key={piece.label} className={index === 0 ? "ebook-offer__item ebook-offer__item--main" : "ebook-offer__item"}>
                  <Image src={piece.image} alt="" width={480} height={679} sizes="56px" className="ebook-offer__thumb" />
                  <div>
                    <p className="ebook-offer__item-label">
                      {piece.label} · {piece.pages} páginas
                      {index > 0 && <span className="ebook-offer__gift"><Gift size={13} aria-hidden="true" /> De regalo</span>}
                    </p>
                    <p className="ebook-offer__item-title">{piece.title}</p>
                    <p className="ebook-offer__item-detail">{piece.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="ebook-offer__price-card" id="ebook-comprar">
              <p className="ebook-offer__price-label">Ebook + 3 bonus · 4 PDF · {EBOOK_TOTAL_PAGES} páginas</p>
              <div className="ebook-offer__prices">
                <s className="ebook-offer__regular"><span className="sr-only">Precio normal: </span>{formatClp(EBOOK_PRICE_REGULAR)}</s>
                <p className="ebook-offer__offer"><span className="sr-only">Precio con descuento: </span>{formatClp(EBOOK_PRICE_OFFER)} <small>CLP</small></p>
                <p className="ebook-offer__save">Ahorras {formatClp(savings.amount)} · {savings.percent}% dcto.</p>
              </div>
              <a className="button button--gold ebook-offer__cta" href={getEbookWhatsappUrl()} target="_blank" rel="noopener noreferrer">
                Quiero el ebook + 3 bonus <MessageCircle size={18} aria-hidden="true" />
              </a>
              <p className="ebook-offer__note"><ShieldCheck size={17} aria-hidden="true" /> Coordinas el pago por WhatsApp y recibes los 4 PDF para leer en el teléfono, la tablet o imprimir.</p>
            </div>

            <p className="ebook-offer__disclaimer">Lectura educativa: no reemplaza la orientación del equipo de salud de tu bebé.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
