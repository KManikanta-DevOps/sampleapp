const http = require('http');
const port = 3000;

const requestHandler = (req, res) => {
  res.end('Hello...! IM GLAD TO WORK WITH ELEVATE LABS');
};

const server = http.createServer(requestHandler);
server.listen(port, () => {
  console.log('Server running on port ${port}');
});
