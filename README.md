Alumno: Aquiles Feder Ponce.

Nombre del proyecto: Cafeteria Dublin.

Descripción: Cafeteria Dublin es un futuro ecommerce el cual se enfocara en la venta de cafe de especialidad de todo el mundo. El proyecto será trabajado con React con vite como orquestador de la operación.

Instrucciones de ejecución: Con los comandos npm install y npm run dev se puede acceder al local host de la aplicación.

Actualización Pre-entrega 2:
Para esta preentrega !Cree mis primeros componentes en React! Siguiendo la consigna cree el Navbar, un widget para el carrito y el itemlistcontainer. Agregue las principales categorias en las que se va a centrar el negocio y le agregue los primeros estilos a los que es el navbar.

Actualización Pre-entrega 3:
Paso a describir los avances en esta pre-entrega. Como indicaba la consigna cree un archivo llamado asyncMock.js donde iba a vivir mi array de objetos simulando una base de datos. Alli mismo agregue la función getProducts() la cual se encarga de exportar dicho array de productos hacia el componente ItemListContainer. Luego cree los componentes Item.jsx e ItemList.jsx. El primero tal cual exigía la consigna se encarga del apartado visual que iba a tener cada card de producto. El segundo se encarga de recorrer dicho array con el metodo .map() y renderizar cada objeto con el componente Item.jsx. Por ultimo ItemListContainer.jsx es el componente que importé en app.jsx.

Actualización Pre-entrega 4:
En esta nueva pre-entrega incorpore los componentes ItemDetailContainer.jsx, ItemDetail.jsx e ItemCount.jsx. El objetivo de esta pre-entrega era conformar un componente el cual se encargue de filtrar por id algun producto mi array de productos simulado en AsyncMock.js, para mostrar una interfaz independiente y al detalle de ese producto, es este caso el id 01 correspondiente a "Cafe Colombia". Ademas incorpore un contador para unidades en ItemCount.jsx con su propia logica. Por ultimo exporte el archivo ItemDetailContainer.jsx en App.jsx y todo funciono sin problemas.

Actualización Pre-entrega 5:
Logre enormes avances en esta preentrega. El proyecto ya tomo forma de E-Commerce real con la implementacion de Browser Routing, y los Navlinks. Logre implementar correctamente todo lo que la consigna pedia, con el filtrado dinamico utilizando useParams y con la variable :id en las rutas creadas. Agregue los componentes NotFound.jsx para rutas no halladas y un Footer.jsx con una estructura basica que junto con el Navbar, se muestran en cada ruta que se despliega. Por ultimo actualice todo el sitio al estilado mediante Tailwind para darle una apariencia mucho más prolija y elegante.

Actualización Pre-entrega 6:
Actualizacion Nº 6 del proyecto, de las mas largas y completas ya que logré integrar satisfactoriamente la logica y el circuito casi completo del carrito de compras con la implementacion de Context al proyecto. En esta ocasión sume los nuevos componentes llamados Loader.jsx, Cart.jsx y CartItem.jsx ademas de la carpeta context y el componente CartContext.jsx encargado principalmente de envolver toda la aplicación y exponer a la misma a los cambios del carrito. Implemente la misma idea de ItemListContainer e ItemList donde Cart se encarga de recorrer el array cart y luego ItemCart muestra el detalle de cada producto del carrito. Implemente la posibilidad de manejar las cantidades desde el carrito ademas de los botones para eliminar el producto y vaciar el carrito. Implemente mediante renderizados condicionales un componente Loader.jsx para las cargas asincronicas y sume al proyecto SweetAlert2 y React Hot Toast para mostrar pequeños mensajes ante los eventos del usuario. Todo manteniendo la estetica de la aplicación con tailwind.
