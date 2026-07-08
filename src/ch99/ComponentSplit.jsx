// 5번 과제: 컴포넌트 하나가 너무 커진 상황을 일부러 만들고 나서, 의미 단위로 쪼개봤다.
// 나눈 기준: "이미지를 보여준다" / "정보를 보여준다" / "담기 버튼을 누르면 동작한다",
// 이렇게 서로 다른 책임 세 가지로 나눴다.

// 쪼개기 전: 이미지, 정보, 담기 버튼이 한 컴포넌트에 다 뭉쳐 있다.
function ProductCardBefore({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price.toLocaleString()}원</p>
      <button onClick={() => onAddToCart(product.id)}>담기</button>
    </div>
  );
}

// 쪼갠 후
function ProductImage({ src, alt }) {
  return <img src={src} alt={alt} />;
}

function ProductInfo({ name, price }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{price.toLocaleString()}원</p>
    </div>
  );
}

function AddToCartButton({ productId, onAddToCart }) {
  return <button onClick={() => onAddToCart(productId)}>담기</button>;
}

function ProductCardAfter({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <ProductImage src={product.imageUrl} alt={product.name} />
      <ProductInfo name={product.name} price={product.price} />
      <AddToCartButton productId={product.id} onAddToCart={onAddToCart} />
    </div>
  );
}

export { ProductCardBefore, ProductCardAfter };
