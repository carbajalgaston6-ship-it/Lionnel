const express = require ('express')
const servidor = express()

servidor.listen(8053)


servidor.get('/', (req, res) => {
        res.send("Servidor ok")
})