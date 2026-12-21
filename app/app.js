const http = require('http');

const employees = [
    { id: 1, name: 'Rahul', role: 'Developer' },
    { id: 2, name: 'Amit', role: 'Tester' }
];

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.url === '/health') {
        res.end(JSON.stringify({ status: 'OK' }));
    } else if (req.url === '/employees') {
        res.end(JSON.stringify(employees));
    } else {
        res.end(JSON.stringify({
            message: 'Employee API is running'
        }));
    }
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Employee API running on port 3000');
});