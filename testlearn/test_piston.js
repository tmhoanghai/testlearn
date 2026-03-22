const https = require('https');

const data = JSON.stringify({
  language: 'cpp',
  version: '10.2.0',
  files: [
    {
      name: 'main.cpp',
      content: '#include <iostream>\nusing namespace std;\nint main() { cout << "Hello World!"; return 0; }'
    }
  ]
});

const options = {
  hostname: 'emacs.ch',
  path: '/api/v2/piston/execute',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, res => {
  console.log(`statusCode: ${res.statusCode}`);
  res.on('data', d => {
    process.stdout.write(d);
  });
});

req.on('error', error => {
  console.error(error);
});

req.write(data);
req.end();