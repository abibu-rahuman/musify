import React from 'react'
import { MdAccountBox } from 'react-icons/md';
import { NavLink } from 'react-router-dom';

const AdminSlidebar = () => {
  return (
    <section className="basis-[16%] h-[880px] bg-slate-600 text-white p-2 font-bold text-[18px] ">
    <nav>
      <ul className="flex flex-col gap-3">
        <li>
          <NavLink to="" className="hover:bg-slate-400 w-full p-3 py-2 rounded flex items-center gap-1 ">
            <MdAccountBox className="text-slate-200" />
            <h1>Create Album</h1>
          </NavLink>
        </li>
       
          </ul>
    </nav>
  </section>
);
};
  


export default AdminSlidebar