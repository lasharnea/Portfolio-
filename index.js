

// Serve index.html with dynamic year
app.get('/', (req, res) => {
  const filePath = __dirname + '/public/index.html';
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error loading page');
    }
    const year = new Date().getFullYear();
    const html = data.replace('<span id="year"></span>', year);
    res.send(html);
  });
});


