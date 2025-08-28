import React from 'react';
import Input from "./Input.jsx";

const Form = ({onSubmit, todoTitle, onChange, placeholder}) => {
    return (
            <form onSubmit={onSubmit}>
                <Input type={'text'} onChange={onChange} value={todoTitle} placeholder={placeholder}/>
            </form>
    );
};

export default Form;
