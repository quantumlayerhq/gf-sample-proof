// gf-sample-proof — minimal app for QuantumDeploy greenfield proof runs.
// Deliberately listens on 8080 (NOT the historical default 3000) so a deploy
// reaching this app proves the detected port was threaded end-to-end (board P1).
const http = require('http');
const port = process.env.PORT || 8080;
const startedAt = new Date().toISOString();

const server = http.createServer((req, res) => {
  if (req.url === '/api/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', port: Number(port), started_at: startedAt }));
    return;
  }
  res.writeHead(200, { 'content-type': 'text/plain' });
  res.end(`gf-sample-proof serving on :${port} — deployed by QuantumDeploy\n`);
});

server.listen(port, () => console.log(`gf-sample-proof listening on :${port}`));
