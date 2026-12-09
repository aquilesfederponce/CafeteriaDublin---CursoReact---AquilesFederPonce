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

Actualización Pre-entrega 7:
LLegue a la penultima preentrega del proyecto, la más cargadita en mi opinión. En esta preentrega agruege muchisimas cosas entre funcionalidades y componentes debido a la integración de Firebase al proyecto. En primer lugar agregue firestore al proyecto, creando su archivo de configuración en la carpeta config, ademas de agregar ciertas reglas para el proyecto. Una vez logrado esto, migré mi array de productos, que hasta el momento se trataban unicamente de cafes, a firebase y cree nuevos objetos para el resto de las categorias, que son Panadería, Pastelería y Catálogo de bebidas.
Una vez creado todos los productos elimine mi archivo mock que simulaba una carga asincronica para aplicar una carga desde firebase trayendo dichos productos y filtrandolos mediante categoria aplicando where(), query() y getDocs(). Esta logica fue aplicada tanto en ItemListContainer e ItemDetailContainer. Ajuste los estados de Try y Catch de la carga asincrona y reutilize mi componente NotFound.jsx para que se monte este componente ante un error. Una vez terminado los productos seguí con la logica correspondiente a la autenticación de usuarios creando el contexto AuthContext.jsx para manejar el sistema de usuarios. Cree el componente Login.jsx para montar la parte del inicio de sesíon o registro del usuario y actualize ela interfaz del navbar para que muestre si su sesión esta iniciada o no, y que se pueda cerrar en cualquier momento. Finalizado esto, cree una proteccíon a la compra si el usuario no esta logeado, haciendo que se redirija a la pantalla de login si este no estaba logeado. Por ultimo implemente las ordenes de compra con un formulario para que el usuario deje sus datos y el pedido es guardado con su propio id.

CONCLUSIÓN:
Luego de haber aprobado correctamente todas las 7 prentregas que conformaron este proyecto, doy por finalizado el mismo, estando muy contento por como fui desarrollando la aplicación y como quedaron todas las funcionalidades. Unicamente me queda ultimar los ultimos detalles para subirlo a Vercel y queda 100% finalizado. Si bien tuve algunas dificultades, pude sobrellevarlas de la mejor manera posible y me voy muy contento de haber podido aprender junto a este curso.

### Configuración de Firebase

Para ejecutar el proyecto de manera local es necesario configurar las variables de entorno correspondientes a Firebase.

1. Crear un archivo `.env` en la raíz del proyecto.
2. Tomar como referencia el archivo `.env.example`.
3. Completar las variables con las credenciales de configuración de Firebase.

Las variables necesarias son:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Una vez configuradas las variables, ejecutar `npm install` y luego `npm run dev` para iniciar la aplicación.

**Importante:** El archivo `.env` no está incluido en el repositorio por motivos de seguridad y para cumplir satisfactoriamente con la consigna propuesta en la plataforma. En caso de querer clonar el proyecto y ejecutarlo localmente, podés solicitar las credenciales mediante un mensaje por la plataforma de entrega.
