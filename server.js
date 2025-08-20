const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const projectsRoute = require('./routes/projects');
const contactRoute = require('./routes/contact');

app.use('/api/projects', projectsRoute);
app.use('/api/contact', contactRoute);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
