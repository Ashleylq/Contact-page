import { readFile } from 'fs/promises';
import http from 'http';

async function read(filename){
    try{
        const data = await readFile(filename);
        return data;
    }
    catch(error){
        throw(error);
    }
}
const server = http.createServer(async (req, res) => {
    const requrl = new URL(req.url, 'http://' + req.headers.host);
    let filename;
    let status = 200;
    let contentType = 'text/html'
    switch(requrl.pathname){
        case '/':
            filename = './index.html';
            break;
        case '/about':
            filename = './about.html';
            break;
        case '/contact':
            filename = './contact.html';
            break;
        case '/main.css':
            filename = './main.css';
            contentType = 'text/css';
            break;
        default:
            filename = './404.html';
            status = 404;
    }
    const data = await read(filename);
    res.writeHead(status, {'content-type' : contentType})
    res.end(data);
})

server.listen(8000);