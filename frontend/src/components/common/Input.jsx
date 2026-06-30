const Input = ({

    placeholder,

    value,

    onChange,

    type = "text"

}) => {

    return (

        <input

            type={type}

            value={value}

            onChange={onChange}

            placeholder={placeholder}

            className="border rounded-lg p-3 w-full outline-none focus:ring-2 focus:ring-blue-500"

        />

    );

};

export default Input;