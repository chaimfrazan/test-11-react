import "./Header.css";

function Header({ form, setForm }) {
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <div>
      <form className="form" onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          name="name"
          onChange={handleChange}
          placeholder="Search by Name..."
        />
        <select name="selected" onChange={handleChange}>
          <option value="selected">Search by Attacks</option>
          <option value="active">Active</option>
          <option value="quiet">Quiet</option>
          <option value="dead">Dead</option>
          <option value="ia">Agent</option>
        </select>
        <button name="all" onChange={handleChange}>
          status filter
        </button>
        <button type="submit">Find Most Dangerous</button>
      </form>
    </div>
  );
}

export default Header;
