import React, { useState, useMemo, useCallback } from 'react';
import { useUsers } from './hooks/useUsers';
import Filters from './components/Filters';
import UserList from './components/UserList';

function App() {
  const [minBalance, setMinBalance] = useState('');
  const [nameFilter, setNameFilter] = useState('');
  const [sortBy, setSortBy] = useState('balance');
  const [sortOrder, setSortOrder] = useState('desc');

  const numericMinBalance = minBalance === '' ? '' : Number(minBalance);
  const { users, loading, error } = useUsers(numericMinBalance);

  const displayedUsers = useMemo(() => {
    let result = [...users];

    if (nameFilter.trim()) {
      const term = nameFilter.toLowerCase();
      result = result.filter(
        (u) =>
          u.userName.toLowerCase().includes(term) ||
          u.userEmail.toLowerCase().includes(term)
      );
    }

    result.sort((a, b) => {
      const factor = sortOrder === 'asc' ? 1 : -1;
      if (sortBy === 'balance') {
        return (a.balance - b.balance) * factor;
      }
      return a.userName.localeCompare(b.userName) * factor;
    });

    return result;
  }, [users, nameFilter, sortBy, sortOrder]);

  const handleMinBalanceChange = useCallback((value) => setMinBalance(value), []);
  const handleNameFilterChange = useCallback((value) => setNameFilter(value), []);
  const handleSortByChange = useCallback((value) => setSortBy(value), []);
  const handleSortOrderChange = useCallback((value) => setSortOrder(value), []);

  return (
    <div className="container">
      <h1>User Balances</h1>
      <p className="subtitle">Development Technical Assessment</p>

      <Filters
        minBalance={minBalance}
        onMinBalanceChange={handleMinBalanceChange}
        nameFilter={nameFilter}
        onNameFilterChange={handleNameFilterChange}
        sortBy={sortBy}
        onSortByChange={handleSortByChange}
        sortOrder={sortOrder}
        onSortOrderChange={handleSortOrderChange}
      />

      {error && <div className="error">Error: {error}</div>}

      {!loading && !error && (
        <div className="stats">
          Showing {displayedUsers.length} of {users.length} users
        </div>
      )}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <UserList users={displayedUsers} />
      )}
    </div>
  );
}

export default App;
