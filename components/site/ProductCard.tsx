import Image from "next/image";
import { Product, fotoDe, waLink } from "@/lib/site";

export default function ProductCard({ p }: { p: Product }) {
  const img = p.img ?? fotoDe(p.name);
  return (
    <article className="card">
      <div className="photo">
        {img ? <Image src={img} alt={p.name} fill sizes="(max-width:860px) 50vw, 240px" style={{ objectFit: "cover" }} /> : <Image src="/logo-criamood.png" alt="" width={120} height={120} style={{ objectFit: "contain", opacity: 0.55 }} />}
      </div>
      <h3>{p.name}</h3>
      {p.price != null && <div className="price">a partir de <b>{p.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</b></div>}
      <div className="p">{p.detail ?? (p.price != null ? "valor final conforme a arte" : "Consulte valores")}</div>
      <a className="btn" href={waLink(`Olá! Quero orçar: ${p.name}${p.detail ? ` (${p.detail})` : ""}.`)} target="_blank" rel="noopener noreferrer">Pedir no WhatsApp</a>
    </article>
  );
}
