import React from 'react'
import CartWidget from './CartWidget'

function NavBar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#333', color: 'white' }}>
      <h1>Mi Tienda</h1>
      <ul style={{ display: 'flex', gap: '1rem', listStyle: 'none' }}>
        <li>Inicio</li>
        <li>Productos</li>
        <li>Contacto</li>
      </ul>
      <CartWidget />
    </nav>
  )
}

export default NavBar