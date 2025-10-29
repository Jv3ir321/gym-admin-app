const express = require('express')
const app = express()
const bcrypt = require('bcrypt')
const session = require('express-session')
const path = require('path')
const userCreation = require("./routes/userCreation")
const mysql = require('mysql')

const conexion = mysql.createConnection ({
    host: 'localhost',
    user: 'usuario',
    password: '12345',
    database: 'gymadmin'  
});

 app.use(session({
    secret : "clave_secreta",
    resave: false,
    cookie: {
        secure: false,
        maxAge: 1000 * 60 * 60 * 24
    }
}))

conexion.connect((err) => {
    if (err) {
        console.log("Ha ocurrido un error al conectarse a la base de datos", err)
    } else{
        return console.log("Conexion exitosa a la base de datos MySQL")
    }
})

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));


app.use("/", userCreation)

app.use("/registro", userCreation)

app.post("/registro/enviar", userCreation)

app.post("/verificar", userCreation)

app.listen(3000, () =>{
    console.log("Servido corriendo en localhost:3000")
})