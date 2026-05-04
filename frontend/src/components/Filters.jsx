import React from 'react';

function Filters({
  minBalance,
  onMinBalanceChange,
  nameFilter,
  onNameFilterChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange
}) {
  return (
    <div className="filters">
      <input
        type="number"
        min="0"
        placeholder="Min balance"
        value={minBalance}
        onChange={(e) => onMinBalanceChange(e.target.value)}
      />
      <input
        type="text"
        placeholder="Filter by name..."
        value={nameFilter}
        onChange={(e) => onNameFilterChange(e.target.value)}
      />
      <select value={sortBy} onChange={(e) => onSortByChange(e.target.value)}>
        <option value="balance">Sort by Balance</option>
        <option value="name">Sort by Name</option>
      </select>
      <button onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}>
        {sortOrder === 'asc' ? '↑ Asc' : '↓ Desc'}
      </button>
    </div>
  );
}

export default React.memo(Filters);
