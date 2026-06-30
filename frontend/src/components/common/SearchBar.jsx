const SearchBar = ({ value, onChange }) => {

    return (

        <input

            value={value}

            onChange={onChange}

            placeholder="Search..."

            className="border rounded-lg p-3 w-96"

        />

    );

};

export default SearchBar;