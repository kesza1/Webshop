import React from 'react'
import { NavLink } from 'react-router'
import { FiShoppingCart } from "react-icons/fi";
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext'

export const Header = () => {

  const { cartCount } = useContext(CartContext)

  const navLinkClass = ({ isActive }) =>
    `btn ${isActive ? "bg-fuchsia-100" : ""}`

  const navLinkIconClass = ({ isActive }) =>
    `btn btn-circle ${isActive ? "bg-fuchsia-100" : ""}`

  return (
    <header className="bg-white shadow-sm">

      <div className="navbar max-w-7xl mx-auto px-4">

        <div className="hidden sm:block flex-1">

          <NavLink to="/" className="text-2xl font-bold text-fuchsia-600">
            Webshop
          </NavLink>

        </div>

        <div className="flex items-center gap-2">

          <NavLink to="/" className={navLinkClass}>
            Kezdőlap
          </NavLink>

          <NavLink to="/products" className={navLinkClass}>
            Termékek
          </NavLink>

          {cartCount > 0 ? (

            <NavLink to="/cart" className={navLinkIconClass}>

              <span className='indicator-item badge badge-secondary'>
                {cartCount}
              </span>

              <FiShoppingCart size={18} />

            </NavLink>

          ) : (

            <button
              type="button"
              disabled
              title="A kosarad üres"
              className="btn btn-circle opacity-50"
            >
              <FiShoppingCart size={18} />
            </button>

          )}

        </div>

      </div>

    </header>
  )
}