import http from 'http';
import servers from './config.js';
import roundrobin from './algorithms.js';

const server = http.createServer((req, res) => {
    const target=roundrobin(servers);
    const targeturl=new URL(target.url);
    console.log(`Forwarding to: ${target.url}`)
  //console.log(`Incoming: ${req.method} ${req.url}`)

  const options = {
    hostname: targeturl.hostname,
    port: targeturl.port,
    path: req.url,
    method: req.method,
    headers: req.headers
  }

  const backendReq = http.request(options, (backendRes) => {
    
    res.writeHead(backendRes.statusCode, backendRes.headers)

    
    backendRes.pipe(res)
  })

  req.pipe(backendReq)
})

server.listen(3000, () => {
  console.log('Load balancer on port 3000')
})