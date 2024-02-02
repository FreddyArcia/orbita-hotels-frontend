interface SortedListsDataType {
  name?: string;
  itemText: string;
}
interface SortedListsType {
  className?: string;
  data: SortedListsDataType[];
}

export const SortedListsAtom = ({ className, data }: SortedListsType) => {
  const renderListItems = (data: SortedListsDataType) => {
    return (
      <li>
        {data.name && <strong>{data.name}: </strong>} {data.itemText}
      </li>
    );
  };

  return (
    <ul
      style={{
        display: "flex",
        flexFlow: "column",
        gap: 8,
        lineHeight: 1.4,
      }}
      className={`SortedListsAtom ${className}`}
    >
      {data.map((item: SortedListsDataType) => {
        if(item.itemText){ return renderListItems(item);}
      })}
    </ul>
  );
};

export default SortedListsAtom;
