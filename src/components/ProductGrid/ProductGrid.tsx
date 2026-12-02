import React, { JSX } from "react";
import ProductCard from "../Product";
import "./ProductGrid.css";
import fallbackWines from "../wines.json";
import type { WineProduct, CartProduct } from "../../types/products";

interface ProductGridProps {
  selectedProducts: CartProduct[];
  setSelectedProducts: (selectedProducts: CartProduct[]) => void;
}

function ProductGrid({ selectedProducts, setSelectedProducts }: ProductGridProps): JSX.Element {

  const [products, setProducts] = React.useState<WineProduct[]>([]);

  const getData = async () => {
    try {
      const response = await fetch("https://api.sampleapis.com/wines/reds");
      if (response.ok) {
        console.log('🍷', response); // TODO: remove this debugging line.
        const json = await response.json();
        
        // This wine API doesn't include prices so I'm adding a random price for each wine.
        const productsWithPrice: WineProduct[] = [...json].map(product => {
          product.price = generateRandomPrice()
          return product;
        });
  
        setProducts(productsWithPrice);
      }
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      } else {
        console.error(error);
      }

      const winesWithSmallImages = filterWinesWithLargeImages();

      const fallbackProductsWithPrice: WineProduct[] = winesWithSmallImages.map(fallbackProduct => ({
        ...fallbackProduct,
        rating: {
          ...fallbackProduct.rating,
          average: Number(fallbackProduct.rating.average),
        },
        price: generateRandomPrice(),
      }));
      
      setProducts(fallbackProductsWithPrice);
    }
  };

  React.useEffect(() => {
    getData();
  }, []);

  return (
    <div className="product_grid">
      {products.map(product => {
        return <ProductCard
          key={product.id}
          product={product}
          selectedProducts={selectedProducts}
          setSelectedProducts={setSelectedProducts}
        />
      })}
    </div>
  );
}

function generateRandomPrice() {
  return Math.round(Math.random() * 100);
}

function filterWinesWithLargeImages() {
  const redWines = fallbackWines.reds;
  const winesWithSmallImage = redWines.filter(wine => wine.image.endsWith("x300.png"));
  return winesWithSmallImage;
}

export default ProductGrid;
