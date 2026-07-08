import { useState } from 'react';

// 3번 과제: 삼항 연산자 버전과 && 버전을 따로 만들어서 나란히 띄워봤다.
// 버튼으로 로그인 상태를 토글하면 둘 다 똑같이 반응하는지 확인해봤다.
function LoginStatusTernary({ isLoggedIn }) {
  return <p>삼항: {isLoggedIn ? '로그인됨' : '로그아웃됨'}</p>;
}

function LoginStatusAnd({ isLoggedIn, userName }) {
  return (
    <div>
      {isLoggedIn && <p>&&: {userName}님, 환영합니다</p>}
      {!isLoggedIn && <p>&&: 로그인이 필요합니다</p>}
    </div>
  );
}

function LoginStatusDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <button onClick={() => setIsLoggedIn((v) => !v)}>로그인 상태 토글</button>
      <LoginStatusTernary isLoggedIn={isLoggedIn} />
      <LoginStatusAnd isLoggedIn={isLoggedIn} userName="김철수" />
    </div>
  );
}

export default LoginStatusDemo;
