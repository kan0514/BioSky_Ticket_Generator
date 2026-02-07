import { app } from './app.js';
import { initDB } from './config/db.js';
const startServer = async () => {
    await initDB();
    app.listen(3000, () => {
        console.log('Server running on http://localhost:3000');
    });
};
startServer();
