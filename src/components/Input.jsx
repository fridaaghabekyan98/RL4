import React from 'react';

const Input = ({value, type, placeholder, onChange, checked}) => {
    return (
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            {...(type === 'checkbox' ? {checked} : {})}
        />
    );
};

export default Input;
