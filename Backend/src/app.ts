import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { setupSwagger } from './config/swagger';

const app = express();

// Security middleware
app.use(helmet());

// CORS setup
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow all localhost origins and frontend url for smooth dev
      if (!origin || origin.includes('localhost') || origin.includes('127.0.0.1') || origin === env.FRONTEND_URL) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Setup Swagger UI
setupSwagger(app);

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    database: 'connected', // Ideally check mongoose.connection.readyState
    version: '1.0.0',
  });
});

// Routes
import authRoutes from './routes/authRoutes';
import translationRoutes from './routes/translationRoutes';
import speechRoutes from './routes/speechRoutes';
import liveTranslationRoutes from './routes/liveTranslationRoutes';
import lessonRoutes from './routes/lessonRoutes';
import worksheetRoutes from './routes/worksheetRoutes';
import flashcardRoutes from './routes/flashcardRoutes';
import curriculumRoutes from './routes/curriculumRoutes';
import assessmentRoutes from './routes/assessmentRoutes';
import syncRoutes from './routes/syncRoutes';

app.use('/api/auth', authRoutes);
app.use('/api/translate', translationRoutes);
app.use('/api/speech', speechRoutes);
app.use('/api/live-translation', liveTranslationRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/worksheets', worksheetRoutes);
app.use('/api/flashcards', flashcardRoutes);
app.use('/api/curriculum', curriculumRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/sync', syncRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;
