import "../styles.css";
import { IoIosSearch } from "react-icons/io";


export default function Searchbar({ query, setQuery, onSubmit }) {

   const handleSubmit = (event) => {
      event.preventDefault();

      onSubmit(query);
   }

    return (
      <>
        <header className="searchbar">
          <form className="form" onSubmit={handleSubmit}>
            <button type="submit" className="button">
              <IoIosSearch color="black" size="1.5em" />
              <span className="button-label">Search</span>
            </button>

            <input
              className="input"
              type="text"
              autoComplete="off"
              autoFocus
              placeholder="Search images and photos"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
        </header>
      </>
    );
}
