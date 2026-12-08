
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<h1>Hello Areeba!</h1><h2>My Azure VM App is Running!</h2>');
});

server.listen(3000, '0.0.0.0', () => {
    console.log('App running on port 3000');
});
