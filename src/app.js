const express = require('express');
const cookieParser = require('cookie-parser');
const userRoute = require('./routes/user.route')
const postRoute = require('./routes/post.route')

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', userRoute)
app.use('/api/posts', postRoute)

module.exports = app;