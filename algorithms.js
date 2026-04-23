let current=0;
const roundrobin= function(servers){
    const server= servers[current % servers.length];
    current++;
    return server;
}
export default roundrobin;