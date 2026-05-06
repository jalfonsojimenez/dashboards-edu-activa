function FilterTags({ items, selectedItems, onToggle }) {
  return (
    <div className="filter-tags">
      <button
        type="button"
        className={selectedItems.includes("todas") ? "filter-tag active" : "filter-tag"}
        onClick={() => onToggle("todas")}
      >
        Todas
      </button>

      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={
            selectedItems.includes(item.id) ? "filter-tag active" : "filter-tag"
          }
          onClick={() => onToggle(item.id)}
        >
          {item.name}
        </button>
      ))}
    </div>
  );
}

export default FilterTags;
