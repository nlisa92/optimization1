const SearchInput = ({ value, onSearch }) => {
  return (
    <input
      type="text"
      value={value}
      placeholder="Поиск..."
      onChange={(e) => onSearch(e.target.value)}
    />
  );
};

export default SearchInput;
