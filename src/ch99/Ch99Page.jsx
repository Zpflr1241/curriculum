import UserCardGrid from './UserCard';
import KeyBugDemo from './KeyBugDemo';
import LoginStatusDemo from './LoginStatusDemo';
import { ProductCardBefore, ProductCardAfter } from './ComponentSplit';

const sampleProduct = {
  id: 1,
  name: '무선 키보드',
  price: 45000,
  imageUrl: '/products/keyboard.png',
};

function Ch99Page() {
  return (
    <div>
      <h2>ch99. 8장 실습 과제 모음</h2>
      <p>8장 실습 과제 5개를 하나씩 다시 만들어보면서 정리한 페이지.</p>

      <section>
        <h3>1. UserCard</h3>
        <UserCardGrid />
      </section>

      <section>
        <h3>2, 4. key 버그 재현 + id로 삭제</h3>
        <KeyBugDemo />
      </section>

      <section>
        <h3>3. 조건부 렌더링 (삼항 / &&)</h3>
        <LoginStatusDemo />
      </section>

      <section>
        <h3>5. 컴포넌트 분리</h3>
        <p>쪼개기 전 (이미지·정보·담기가 한 컴포넌트에 뭉쳐 있었다)</p>
        <ProductCardBefore product={sampleProduct} onAddToCart={(id) => console.log('담기:', id)} />
        <p>쪼갠 후 (이미지 표시 / 정보 표시 / 담기 동작으로 나눴다)</p>
        <ProductCardAfter product={sampleProduct} onAddToCart={(id) => console.log('담기:', id)} />
      </section>
    </div>
  );
}

export default Ch99Page;
