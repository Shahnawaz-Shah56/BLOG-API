require('dotenv').config()
const app = require('./src/app');
const connectDB = require('./src/db/db');

connectDB().then(() => {
    app.listen(3000, () => {
        console.log('Server running on port 3000 ✅')
    })
}).catch((err) => {
    console.log('DB connection failed ❌', err)
})
