import React from 'react';

function UserList({ users }) {
  if (users.length === 0) {
    return <div className="empty">No users found.</div>;
  }

  return (
    <div className="user-list">
      {users.map((user) => (
        <div key={user.userId} className="user-item">
          <div>
            <div className="user-name">{user.userName}</div>
            <div className="user-email">{user.userEmail}</div>
          </div>
          <div className={`user-balance ${user.balance < 0 ? 'negative' : ''}`}>
            {user.balance.toFixed(2)} €
          </div>
        </div>
      ))}
    </div>
  );
}

export default React.memo(UserList);
