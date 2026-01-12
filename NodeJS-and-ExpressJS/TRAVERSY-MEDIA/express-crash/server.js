import express from 'express';
import path from 'path';
import posts from './routes/postRoutes.js';
import logger from './middleware/loggerMiddleware.js';
import errorHandler from './middleware/error.js';

const PORT = process.env.PORT || 5001;

const app = express();

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Logger middleware
app.use(logger);

// Routes
app.use('/api/posts', posts);

// setup static folder
// app.use(express.static(path.join(__dirname, 'public')));

// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'index.html'))
// })
// app.get('/about', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'about.html'));
// })

// Error Handler
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server is up and running on PORT ${PORT}`));