import { products } from '../data/products';
import { ProductCard } from './ProductCard';

export function Products() {
  return (
    <section id="products" className="products shell">
      <div className="section-heading">
        <span className="eyebrow">Collection signature</span>
        <h2>Soins essentiels pour une peau radieuse.</h2>
        <p>Trois formules luxueuses pensées pour une routine simple et efficace.</p>
      </div>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
