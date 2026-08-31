import app from './app';
import { env } from './config/env';
import { connectDB } from './config/db';
import { logger } from './utils/logger';

const startServer = async () => {
  try {
    // Connect to database
    await connectDB();

    // Start server
    const server = app.listen(env.PORT, () => {
      logger.info(
        `Server running in ${env.NODE_ENV} mode on port ${env.PORT}`
      );
    });

    // Handle unhandled promise rejections
    process.on('unhandledRejection', (err: any) => {
      logger.error(`Error: ${err.message}`);
      // Close server & exit process
      server.close(() => process.exit(1));
    });
  } catch (error) {
    logger.error(error as Error, 'Failed to start server:');
    process.exit(1);
  }
};

startServer();
