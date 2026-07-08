import { useState } from 'react';

// 2, 4번 과제: key를 고유 id로 줬을 때와 index로 줬을 때 뭐가 다른지 직접 만들어서 확인해봤다.
// TodoItem에 "완료 체크"라는, todos 배열에는 없는 로컬 상태를 하나 넣어뒀다.
// 이 체크 표시가 항목을 따라가는지 화면상의 자리를 따라가는지 보면 key의 역할이 바로 보인다.
function TodoItem({ todo, onDelete }) {
  const [checked, setChecked] = useState(false);

  return (
    <li>
      <label>
        <input type="checkbox" checked={checked} onChange={() => setChecked((c) => !c)} />
        {todo.text}
      </label>
      <button onClick={() => onDelete(todo.id)}>삭제</button>
    </li>
  );
}

function KeyBugDemo() {
  const [todos, setTodos] = useState([
    { id: 1, text: '할 일 A' },
    { id: 2, text: '할 일 B' },
    { id: 3, text: '할 일 C' },
  ]);
  const [useIndexKey, setUseIndexKey] = useState(false);

  const addToTop = () => {
    setTodos((prev) => [{ id: Date.now(), text: '새로 추가된 할 일' }, ...prev]);
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  return (
    <div>
      <p>
        아무 항목이나 체크해두고 "맨 위에 항목 추가"를 눌러봤다. key=id일 때는 체크가 그
        항목에 그대로 남아있는데, 아래 체크박스로 key=index 모드로 바꾸고 똑같이 해보면
        체크 표시가 엉뚱한 항목으로 넘어간다. 실제로 해보니 진짜 그렇게 됐다.
      </p>
      <label>
        <input
          type="checkbox"
          checked={useIndexKey}
          onChange={(e) => setUseIndexKey(e.target.checked)}
        />
        {' key={index} 모드로 전환 (버그 재현용)'}
      </label>
      <button onClick={addToTop}>맨 위에 항목 추가</button>
      <ul>
        {todos.map((todo, index) => (
          <TodoItem key={useIndexKey ? index : todo.id} todo={todo} onDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
}

export default KeyBugDemo;
