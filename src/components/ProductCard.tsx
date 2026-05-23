import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-content">
        <div>
          <span className="product-label">Best-seller</span>
          <h3>{product.name}</h3>
        </div>
        <p>{product.description}</p>
      </div>
      <div className="product-footer">
        <span className="product-price">{product.price}</span>
        <button className="button button-tertiary">Ajouter au panier</button>
      </div>
    </article>
  );
}
