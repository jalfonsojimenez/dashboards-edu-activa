function FilterTabs({ value, onChange }) {
  const options = [
    { id: "todas", label: "Todas" },
    { id: "caso", label: "Casos" },
    { id: "simulador", label: "Simuladores" },
  ];

  return (
    <div className="filter-tabs">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={value === option.id ? "filter-tab active" : "filter-tab"}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default FilterTabs;
