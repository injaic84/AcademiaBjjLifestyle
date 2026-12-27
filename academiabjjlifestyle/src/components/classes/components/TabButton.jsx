export default function TabButton({
  id,
  panelId,
  label,
  isSelected,
  onSelect,
}) {
  return (
    <button
      type="button"
      role="tab"
      id={id}
      aria-selected={isSelected}
      aria-controls={panelId}
      tabIndex={isSelected ? 0 : -1}
      className={isSelected ? "tab-btn active" : "tab-btn"}
      onClick={onSelect}
    >
      {label}
    </button>
  );
}
