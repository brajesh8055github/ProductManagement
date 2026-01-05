export default function ProductCard({ product, onEdit }) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p>{product.category}</p>
      <p>Stock: {product.stock || 0}</p>
      {product.description && <p>{product.description}</p>}
      <button onClick={() => onEdit(product)}>Edit</button>
    </div>
  );
}
