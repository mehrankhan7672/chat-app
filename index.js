const express = require('express');
const app = express();
const { createServer } = require('node:http')
const server = createServer(app)
const io = require('socket.io')(server)

app.use(express.static('public'))
app.get('/', (req, res) => {
    return res.sendFile('index.html');
});
io.on('connection', (socket) => {
    console.log('a user connected :' + socket.id);

    socket.on('message', (msg) => {
        console.log(msg)
        io.emit('message', msg)
    })
})
server.listen(3000, () => {
    console.log('Server listening on port 3000');
});
