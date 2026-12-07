import React, { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { inputCls } from "../utils/ui";

const PasswordInput = ({ id, name, value, onChange, placeholder }) => {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${inputCls} pr-10`}
        required
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300"
      >
        {show ? <IoMdEye /> : <IoMdEyeOff />}
      </button>
    </div>
  );
};

export default PasswordInput;
