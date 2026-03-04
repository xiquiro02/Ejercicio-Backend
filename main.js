import express from 'express';
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.json(
        {mensaje: "Bienvenido al sistema"}
    )
})

app.get('/aprendices', function (req, res) {
    res.json({
        mensaje: "El sistema de gestión de aprendices permite crear, actualizar, consultar y Eliminar en la base de datos"
    })
})

app.get('/programas' , (req, res) => {
    res.json([
        {descripcion: "Analisis y Desarrollo de Software: es el proceso integral de diseñar, programar, probar y mantener aplicaciones y sistemas informáticos para solucionar necesidades específicas."},
        {descripcion: "El mantenimiento de software: es el proceso continuo de modificar, actualizar y optimizar aplicaciones tras su entrega para corregir errores, mejorar el rendimiento y adaptarlas a nuevas necesidades."}
    ])

})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
