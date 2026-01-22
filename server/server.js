const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');

dotenv.config();

// connect database
mongoose.connect(
    process.env.MONGODB_URI.replace(
        "<DB_PASSWORD>",
        process.env.DATABASE_PASSWORD
    )
).then(() => {
    console.log("MongoDB connected");
}).catch((error) => {
    console.log("MongoDB connection error", error);
});

const port = process.env.PORT || 5001;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
