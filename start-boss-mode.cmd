@echo off
cd /d "%~dp0"
echo If I was the CEO of... is starting...
echo.
echo Open this link in your browser:
echo http://127.0.0.1:5173
echo.
node -e "const http=require('http'),fs=require('fs'),path=require('path');const root=process.cwd();const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8'};http.createServer((req,res)=>{const u=new URL(req.url,'http://127.0.0.1');const n=u.pathname==='/'?'index.html':decodeURIComponent(u.pathname.slice(1));const f=path.join(root,n);fs.readFile(f,(e,d)=>{if(e){res.writeHead(404,{'content-type':'text/plain; charset=utf-8'});res.end('Not found');return;}res.writeHead(200,{'content-type':types[path.extname(f)]||'application/octet-stream'});res.end(d);});}).listen(5173,'127.0.0.1',()=>console.log('Running. Keep this window open while you play.'));"
