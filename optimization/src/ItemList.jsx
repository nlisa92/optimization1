import { useMemo } from "react";

const ItemList = ({ itemsElement, search }) => {
  const filteredItemsElement = useMemo(() => {
    return itemsElement.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [itemsElement, search]);
  return (
    <ul
      style={{
        listStyle: "none",
        paddingLeft: "0",
      }}
    >
      {filteredItemsElement.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
};

export default ItemList;
