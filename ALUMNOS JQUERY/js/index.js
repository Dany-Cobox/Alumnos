

const express = require('express')
const sql = require('mssql')
const cors = require('cors')
const app = express()
app.use(express.json())

app.use(cors())

app.use(express.urlencoded({ extended: true }))


const config={
    user:'SA',
    password:'Sys12345@',
    server:'Localhost',
    database:'Alumnos',
    options:{
        trustServerCertificate:true
    }
}

app.post('/alumnos', async function(req, res){
    var nombre      = req.body.nombre
    var apellido   = req.body.apellido
    var edad        = req.body.edad 

    try{
        await sql.connect(config)
        await sql.query(`INSERT INTO Alumno (nombre,apellido,edad) VALUES ('${nombre}','${apellido}',${edad})`)
        res.json({ err:false, message: "Alumno Creado Correctamente"})
    }
    catch(error){
        res.json({err: true,mensaje: error.message})
    }
})


 app.get('/alumnos', async function(req, res){
           try{
            await sql.connect(config)
            var resultado = await sql.query(`SELECT * FROM Alumno`)
            res.json(resultado.recordset)
        }
        catch(error){
            res.json({err: true,mensaje: error.message})
        }
     
    })




app.get('/alumnos/:id',async function (req, res) {
       try{
            await sql.connect(config)
            var resultado = await sql.query(`SELECT * FROM Alumno Where id = ${req.params.id}`)
            res.json(resultado.recordset)
        }
        catch(error){
            res.json({err: true,mensaje: error.message})
        }
})

app.patch('/alumnos/:id',async function (req, res) {
       try{
        console.log(req.body)
            await sql.connect(config)
            var resultado = await sql.query (`UPDATE alumno SET nombre = '${req.body.nombre}', apellido = '${req.body.apellido}', edad=${req.body.edad} WHERE id=${req.params.id}`)
            res.json({ err: false, message: "Alumno actualizado correctamente" })
            
        }
        catch(error){
            res.json({err: true,mensaje: error.message})
        }
})

app.delete('/alumnos/:id',async function (req, res) {
       try{
        console.log(req.body)
            await sql.connect(config)
            var resultado = await sql.query (`DELETE FROM ALUMNO WHERE ID=${req.params.id}`)
            res.json({ err: false, message: "Alumno Eliminado" })
            
        }
        catch(error){
            res.json({err: true,mensaje: error.message})
        }
})

app.listen(3000,function(){
console.log("si Funciono")
});