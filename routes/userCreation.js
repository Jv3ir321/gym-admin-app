const express = require('express')
const app = express()
const bcrypt = require('bcrypt')
const session = require('express-session')
const mysql = require('mysql')
const path = require('path')
const { error } = require('console')
const { ifError } = require('assert')
const router = express.Router()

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

router.get("/", (req, res) => {
    res.render("login")
})

router.get("/registro", (req, res) => {
    res.render("registro")
})

router.post("/registro/enviar", async (req, res) => {
    const identificacion = req.body.identificacion
    const nombre = req.body.nombre
    const mail = req.body.mail
    const fechanacimiento = req.body.fechanacimiento
    const password = req.body.password
    const rolusuario = req.body.rolusuario


    const saltRounds = 10
    const hashedPassw = await bcrypt.hash(password, saltRounds)

    const consultaRegistrar = "INSERT INTO USUARIOS(id_usuario, nombre_usuario, mail_usuario, pass_usuario, rol_usuario,fecha_nacimiento) VALUES(?,?,?,?,?,?)";
    conexion.query(consultaRegistrar, [identificacion, nombre, mail, hashedPassw, rolusuario, fechanacimiento], (err) => {
        if (err) {
            console.log("Ha habido un error", err);
            return res.status(500).send("Ha ocurrido un error al registrar el usuario");
        }

        console.log("Se ha registrado con exito")
        res.redirect("/")
    })
})

router.post("/verificar", async (req, res) => {
    const usuario = req.body.usuario
    const password = req.body.password

    const consultaVerUsuario = "SELECT * FROM USUARIOS where nombre_usuario = ?"
    conexion.query(consultaVerUsuario [usuario], async (err, resultado)=> {
        if (err) {
            console.log("Ha ocurrido un error", err)
            return res.status(500).send("Ha ocurrido un error al buscar el usuario")
        }

        if (resultado.length === 0) {
            console.log("Usuario no encontrado")
            return res.status(400).send("Usuario no encontrado")
        }

        const datos = resultado[0]
        try {

            const match = await bcrypt.compare(password, datos.pass_usuario);
            if (!match) {
                console.log("La contraseña que introdujo es incorrecta")
                return res.redirect("/")
            }

            req.session.login = true;
            req.session.nomusr = datos.nombre_usuario;
            req.session.mail = datos.mail_usuario;
            req.session.id = datos.id_usuario;
            req.session.fr = datos.fecha_registro


            console.log("Inicio de sesion satisfactorio, bienvenido", datos.nombre_usuario)
            res.redirect("/inicio")
        } 
        catch (error) {
            console.log("Error al compara contraseñas", err)
            return res.status(500).send("Error")
        }
        
    })
})



module.exports = router;