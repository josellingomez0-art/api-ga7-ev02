// Importar Express
const express = require('express');

// Crear aplicación
const app = express();

// Permite recibir JSON
app.use(express.json());

// Base de datos temporal
let usuarios = [];

/*
 Servicio de Registro
*/
app.post('/registro', (req, res) => {

    const { usuario, password } = req.body;

    const existe = usuarios.find(
        u => u.usuario === usuario
    );

    if (existe) {
        return res.status(400).json({
            mensaje: 'El usuario ya existe'
        });
    }

    usuarios.push({
        usuario,
        password
    });

    res.json({
        mensaje: 'Usuario registrado correctamente'
    });

});

/*
 Servicio de Inicio de Sesión
*/
app.post('/login', (req, res) => {

    const { usuario, password } = req.body;

    const usuarioEncontrado = usuarios.find(
        u =>
            u.usuario === usuario &&
            u.password === password
    );

    if (usuarioEncontrado) {

        return res.json({
            mensaje: 'Autenticación satisfactoria'
        });

    }

    res.status(401).json({
        mensaje: 'Error en la autenticación'
    });

});

// Puerto
const PORT = 3000;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
