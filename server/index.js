import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors(
    {
        origin: [
            'http://localhost:3000',
            'http://localhost:5173',
            'http://localhost:5174',

            // add production url
        ],
        credentials: true,
        // methods: ['GET', 'POST'],
        // allowedHeaders: ['Content-Type', 'Authorization'],

    }
));


app.get("/api/message", (req, res) => {
    res.json({message : 'Hello from the server!'});
})

const PORT = 8001;
app.listen(PORT, "0.0.0.0", () => console.log(`Server is running at http://localhost:${PORT}`));

