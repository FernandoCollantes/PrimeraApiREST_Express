// Importar el módulo de Express
import express from "express";

app.use(express.json());
const clientesRoutes = require('./routes/clientesRoutes');
const app = express();

app.use(express.json());
app.use('/clientes', clientesRoutes);

const PORT = 3001;
app.listen(PORT, ()=> {
    console.log('Servidor escuchando en http://localhost:3001');

});
















/*
// http://localhost:3001/clientes?nombre=carlos&apellido=basulto
app.get("/clientes", (req, res) => {
    const nombre = req.query.nombre;
    const apellido = req.query.apellido;
    if(apellido==null){
        res.send("Listado de clientes: " + nombre);

    }else{
        res.send("listado de clientes " + nombre + " " + apellido);
    }
});


app.get("/", (req, res) => {
res.send("Listado de Clientes");
});

app.get("/productos", (req, res) =>{
    res.send("Listado de Productos");
});



app.post("/productos", (req, res) =>{
    const contenido = req.body;
    const otronombre=req.query.otronombre;
    /*for (let index = 0; index < contenido.length; index++) {
        const element = contenido[index];
        console.log(element);
    }
    

    console.log(contenido);
    res.send("Listado de Productos, esto es una llamada post" + otronombre+ " "+contenido.nombre+ " "+ contenido.apellido1);
});


app.put("/productos", (req, res) =>{
    res.send("Listado de Productos, esto es una llamada put");
});




app.get("/pedidos", (req, res) =>{
    res.send("Listado de pedidos");
});

// http://localhost:3001/clientes/1
app.get("/clientes/:id", (req, res) => {
    //accediendo a campos Params
    const id=req.params.id;
    res.send("Hola soy Listado de clientes. " + id  );
});



// Definir el puerto donde escuchará el servidor
const PORT = 3001;
// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
console.log(` Servidor en ejecución: http://localhost:${PORT}`);

});
*/