import "dotenv/config";
import { buildApp } from './app.js'; // Import the factory

const start = async () => {
  // 1. Initialize the app using your factory logic
  const app = await buildApp();

  try {
    // 2. Start the server
    const address = await app.listen({
      port: 3001,
      host: '0.0.0.0'
    });
    
    // The console.log(app.printRoutes()) inside buildApp will now trigger here
    app.log.info(`Server listening at ${address}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();