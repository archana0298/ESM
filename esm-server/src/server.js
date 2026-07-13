import app from "./app.js";
import dotenv from 'dotenv';
import testConnection from "./utils/testConnection.js";

dotenv.config();
const PORT = process.env.PORT || 5000
const startServer = async () => {
  await testConnection();
  app.listen(PORT, () => {
    
    console.log(`🚀 Server running on port ${PORT}`);
  });
}
startServer()