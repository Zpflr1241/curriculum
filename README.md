# ch99

프론트엔드 커리큘럼 8장(React 컴포넌트 기초) 실습 과제 5개를 만들어보고 정리한 프로젝트.

## 과제 내용

1. `UserCard` — `name`, `role`, `avatarUrl`을 props로 받는 카드 컴포넌트. 데이터가 다른 카드 3개를 렌더링해봄.
2. `KeyBugDemo` — key를 고유 id로 줬을 때와 index로 줬을 때의 차이를 직접 재현. 각 항목에 "완료 체크"라는, 배열에는 없는 로컬 상태를 둬서 key=index 모드로 바꾸고 항목을 추가하면 체크 표시가 엉뚱한 항목으로 넘어가는 걸 눈으로 확인할 수 있음.
3. `LoginStatusDemo` — 로그인 상태에 따른 조건부 렌더링을 삼항 연산자와 `&&`로 각각 구현하고 토글 버튼으로 비교.
4. (2번에 포함) — 할 일 삭제 버튼을 `onClick={() => onDelete(todo.id)}`로 항목별 id를 넘겨 처리.
5. `ComponentSplit` — 이미지·정보·담기 버튼이 한 컴포넌트에 뭉쳐 있던 걸 세 가지 책임(이미지 표시 / 정보 표시 / 담기 동작)으로 쪼갠 전/후 비교.

## 실행 방법

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   
```

## 참고

- 일부 쓰이지 않는 패키지가 있다.
