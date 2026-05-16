
function MisDatos(){

  const productos = [
    { nombre: "Tv", id: 1, precio: 200000 },
    { nombre: "Diso", id: 2, precio: 500000 },
    { nombre: "asfjdsdfjapso",  id: 3, precio: 1000000},
  ]

  const ListaProductos = productos.map(producto =>
    <li key= {producto.id}>
      {producto.nombre} - ${producto.precio}
    </li>
  )

  return (
    <ul>
      {ListaProductos}
    </ul>
  )

}

export default MisDatos;
