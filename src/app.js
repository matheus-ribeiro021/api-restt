
import express  from 'express'
const app = express()


// criando a nota raiz
app.get('/',(req, res) =>{
    res.send('minha api rest com express')
})

export default app