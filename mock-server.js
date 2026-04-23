import http from 'http';

const PORT = process.env.PORT || 3001

const server = http.createServer((req, res) => {
  console.log(`[Backend ${PORT}] received: ${req.method} ${req.url}`)
  
  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({
    message: 'Hello from backend!',
    port: PORT,
    url: req.url
  }))
});

server.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`)
});