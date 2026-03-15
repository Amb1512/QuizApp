export default function Dropdown({ title, value, setValue, options }) {
  return (
    <>
      <p className="section-title">{title}</p>

      <div className="class-dropdown-wrap">
        <select
          className="class-select"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        >
          <option value="">Select...</option>

          {options.map(([val, label]) => (
            <option key={val} value={val}>
              {label}
            </option>
          ))}
        </select>

        <span className="class-select-arrow">▾</span>
      </div>
    </>
  );
}