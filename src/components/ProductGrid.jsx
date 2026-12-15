import ProductCard from './ProductCard.jsx';
import Reveal from './Reveal.jsx';

export default function ProductGrid({ products }) {
  return (
    <div className="grid">
      {products.map((p, i) => <Reveal key={p.id} delay={(i % 4) * 90}><ProductCard product={p} /></Reveal>)}
    </div>
  );
}
