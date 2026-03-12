import express from 'express';
import { createEvent, getEvents, getEventById, updateEvent, deleteEvent, getMyEvents, getEventAnalytics } from '../controllers/eventController.js';
import { protect, restrictTo } from '../middleware/authMiddleware.js';
import { upload } from '../services/fileUploadService.js';

const router = express.Router();

router.get('/', getEvents);
router.get('/my-events', protect, restrictTo('organizer'), getMyEvents);
router.get('/:id', getEventById);
router.get('/:id/analytics', protect, restrictTo('organizer'), getEventAnalytics);
router.post('/', protect, restrictTo('organizer'), upload.single('image'), createEvent);
router.put('/:id', protect, restrictTo('organizer'), upload.single('image'), updateEvent);
router.delete('/:id', protect, restrictTo('organizer'), deleteEvent);

export default router;
