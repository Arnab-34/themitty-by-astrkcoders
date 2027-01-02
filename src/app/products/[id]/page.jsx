import { notFound } from 'next/navigation';
import { PRODUCTS } from '../../../data/catalog';
import ProductDetailView from '../../../components/ProductDetailView';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) {
    return { title: 'Product Not Found | The Mitty' };
  }
  return {
    title: `${product.name} | The Mitty`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const sameCat = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  const relatedProducts = [...sameCat, ...others].slice(0, 4);

  return <ProductDetailView product={product} relatedProducts={relatedProducts} />;
}
