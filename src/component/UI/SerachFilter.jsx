export const SerachFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  countries,
  setCountries,
}) => {
  const hanldeInputChange = (event) => {
    event.preventDefault();
    setSearch(event.target.value);
  };
  const handleselectChange = (evant) => {
    event.preventDefault();
    setFilter(evant.target.value);
  };
  const soutCountries = (value) => {
    const sortCountry = [...countries].sort((a, b) => {
      return value === "asc"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common);
    });
    setCountries(sortCountry);
  };
  return (
    <section className="section-searchFilter container">
      <div>
        <input
          type="text"
          placeholder="search"
          value={search}
          onChange={hanldeInputChange}
        />
      </div>
      <div>
        <button onClick={() => soutCountries("asc")}>Asc</button>
      </div>
      <div>
        <button onClick={() => soutCountries("des")}>Desc</button>
      </div>
      <div>
        <select
          className="select-section"
          value={filter}
          onChange={handleselectChange}
        >
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </section>
  );
};
