import { Router } from 'express';
import {
  addAttachments,
  createReport,
  getReportById,
  submitReport
} from '../controllers/report.controller';

const router = Router();

router.post('/', createReport);
router.post('/:id/attachments', addAttachments);
router.patch('/:id/submit', submitReport);
router.get('/:id', getReportById);

export default router;
