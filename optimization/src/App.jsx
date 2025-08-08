import { useCallback, useMemo, useState } from "react";
import SearchInput from "./SearchInput";
import ItemList from "./ItemList";
import CounterButton from "./CounterButton";
import withRenderTracker from "./hoc";
import "./App.css";

const TrackerList = withRenderTracker(ItemList, "ItemList");

function App() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const itemsElement = useMemo(() => {
    return [...Array(102)].map((_, i) => `${i + 1}. Элемент`);
  }, []);

  const handleSearch = useCallback((text) => {
    setSearch(text);
  }, []);

  const incrementCount = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div>
      <h1>Счётчик: {count}</h1>
      <SearchInput value={search} onSearch={handleSearch} />
      <CounterButton count={count} onIncrement={incrementCount} />
      <TrackerList itemsElement={itemsElement} search={search} />
    </div>
  );
}

export default App;
