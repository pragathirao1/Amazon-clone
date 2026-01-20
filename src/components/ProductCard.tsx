import Link from 'next/link';
import Image from 'next/image';

export default function ProductCard({ product }: { product: any }) {
    return (
        <div className="product-card">
            <Link href={`/productDetail?productId=${product.id}`}>
                <div className="product-image-container">
                    <Image
                        src={product.image_url}
                        alt={product.name}
                        width={200}
                        height={200}
                        className="product-image"
                    />
                </div>
                <div className="product-info">
                    <h2 className="product-title">{product.name}</h2>
                    <div className="product-rating">
                        <span style={{ color: '#ffa41c' }}>
                            {'★'.repeat(Math.round(product.rating))}
                            {'☆'.repeat(5 - Math.round(product.rating))}
                        </span>
                        <span style={{ color: '#007185', marginLeft: '5px' }}>{product.rating}</span>
                    </div>
                    <div className="product-price">
                        <sup>$</sup>
                        {Math.floor(product.price)}
                        <sup>{(product.price % 1).toFixed(2).substring(2)}</sup>
                    </div>
                    <div className="prime-label">✓prime</div>
                </div>
            </Link>
        </div>
    );
}
