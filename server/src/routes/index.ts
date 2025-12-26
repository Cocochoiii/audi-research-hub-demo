import { Router } from 'express';
import { AuthController, StudyController, AnalyticsController, TrendController } from '../controllers';
import { authenticate, authorize, validators, validate } from '../middleware';

const router = Router();

// Health check
router.get('/health', (req, res) => res.json({ status: 'ok', timestamp: new Date().toISOString() }));

// Auth routes - NO rate limiting
const authRouter = Router();
authRouter.post('/login', validators.login, validate, AuthController.login);
authRouter.post('/register', validators.register, validate, AuthController.register);
authRouter.post('/refresh', AuthController.refreshToken);
authRouter.post('/logout', AuthController.logout);
authRouter.get('/profile', authenticate, AuthController.getProfile);
authRouter.patch('/profile', authenticate, AuthController.updateProfile);
authRouter.post('/change-password', authenticate, AuthController.changePassword);
router.use('/auth', authRouter);

// Study routes
const studyRouter = Router();
studyRouter.get('/', validators.studyFilters, validate, StudyController.getAll);
studyRouter.get('/featured', StudyController.getFeatured);
studyRouter.get('/recent', StudyController.getRecent);
studyRouter.get('/search', StudyController.search);
studyRouter.get('/tags', StudyController.getTags);
studyRouter.get('/stats', authenticate, StudyController.getStats);
studyRouter.get('/:id', validators.idParam, validate, StudyController.getById);
studyRouter.post('/', authenticate, authorize('admin', 'researcher'), validators.createStudy, validate, StudyController.create);
studyRouter.patch('/:id', authenticate, authorize('admin', 'researcher'), validators.idParam, validators.updateStudy, validate, StudyController.update);
studyRouter.delete('/:id', authenticate, authorize('admin'), validators.idParam, validate, StudyController.delete);
studyRouter.post('/:id/download', validators.idParam, validate, StudyController.download);
router.use('/studies', studyRouter);

// Analytics routes
const analyticsRouter = Router();
analyticsRouter.get('/overview', authenticate, AnalyticsController.getOverview);
analyticsRouter.get('/studies', authenticate, AnalyticsController.getStudyAnalytics);
router.use('/analytics', analyticsRouter);

// Trend routes
const trendRouter = Router();
trendRouter.get('/', TrendController.getAll);
trendRouter.get('/stats', TrendController.getStats);
trendRouter.get('/:id', validators.idParam, validate, TrendController.getById);
trendRouter.post('/', authenticate, authorize('admin', 'researcher'), TrendController.create);
trendRouter.patch('/:id', authenticate, authorize('admin', 'researcher'), validators.idParam, validate, TrendController.update);
trendRouter.delete('/:id', authenticate, authorize('admin'), validators.idParam, validate, TrendController.delete);
router.use('/trends', trendRouter);

export default router;
