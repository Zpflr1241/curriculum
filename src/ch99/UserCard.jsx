// 1번 과제: name, role, avatarUrl을 props로 받는 UserCard를 만들고
// 데이터만 다른 카드 여러 개를 렌더링해봤다.
function UserCard({ name, role, avatarUrl }) {
  return (
    <div className="user-card">
      <img src={avatarUrl} alt={`${name}의 프로필 사진`} />
      <h3>{name}</h3>
      <p>{role}</p>
    </div>
  );
}

const members = [
  { id: 1, name: '정하늘', role: 'PM', avatarUrl: '/avatars/4.png' },
  { id: 2, name: '최지우', role: 'QA', avatarUrl: '/avatars/5.png' },
  { id: 3, name: '한소희', role: '데이터', avatarUrl: '/avatars/6.png' },
];

function UserCardGrid() {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      {members.map((member) => (
        <UserCard key={member.id} name={member.name} role={member.role} avatarUrl={member.avatarUrl} />
      ))}
    </div>
  );
}

export default UserCardGrid;
