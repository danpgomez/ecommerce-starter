import { useState, JSX } from "react";
import "./Product.css";
import Rating from "../Rating";
import type { WineProduct, CartProduct } from "../../types/products";

interface ProductProps {
  product: WineProduct;
  selectedProducts: CartProduct[];
  setSelectedProducts: (selectedProducts: CartProduct[]) => void;
}

function Product({ product, selectedProducts, setSelectedProducts }: ProductProps): JSX.Element {
  const [isSelectedProduct, setIsSelectedProduct] = useState(false);
  const productClass = isSelectedProduct ? "product_card selected" : "product_card";
  
  return (
    <button 
    className={productClass}
    onClick={() => {
      setIsSelectedProduct(true);
      const existingIndex = selectedProducts.findIndex(p => p.id === product.id);
      
      if (existingIndex !== -1) {
        // Product exists in selectedProducts
        const updatedProducts = selectedProducts.map((p, index) => {
          return index === existingIndex ? {...p, quantity: p.quantity + 1} : p;
        });
        setSelectedProducts(updatedProducts);
      } else {
        // Add product to selectedProduct because it's not already there.
        setSelectedProducts([...selectedProducts, { ...product, quantity: 1 }]);
      }
    }}
    >
    <article>
      <div className="product_image_wrapper">
        <img src={product.image} alt={product.wine}/>
      </div>
      <p className="product_title">{product.wine}</p>
      <p className="product_winery">{product.winery}</p>
      <p>
        <span className="product_price">{'$' + product.price}</span>
        <Rating ratingValue={product.rating.average} />
      </p>
    </article>
    </button>
  );
}

export default Product;
