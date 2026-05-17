import { Router } from 'express';
import { GroupController } from '../controllers/group.controller.js';
import { validate, validateParams } from '../middlewares/validation.js';
import { z } from 'zod';

const router = Router();
const groupController = new GroupController();

const groupCreateSchema = z.object({
  name: z.string().min(3).max(100),
  description: z.string().max(500).optional(),
  subject: z.string().min(2),
  isPublic: z.boolean(),
});

const resourceSchema = z.object({
  title: z.string().min(1),
  type: z.enum(['pdf', 'video', 'link']),
  url: z.string().url(),
});

const milestoneSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  dueDate: z.string().datetime(),
});

const taskSchema = z.object({
  title: z.string().min(1),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.string().datetime().optional(),
  completed: z.boolean().optional(),
});

const examSchema = z.object({
  title: z.string().min(1),
  subject: z.string().min(1),
  date: z.string().datetime(),
  priority: z.enum(['low', 'medium', 'high']),
});

router.post('/', validate(groupCreateSchema), groupController.createGroup.bind(groupController));
router.get('/my', groupController.getUserGroups.bind(groupController));
router.get('/public', groupController.getPublicGroups.bind(groupController));
router.get('/:groupId', groupController.getGroupDetails.bind(groupController));
router.post('/:groupId/join', groupController.joinGroup.bind(groupController));
router.post('/:groupId/resources', validate(resourceSchema), groupController.addResource.bind(groupController));
router.post('/:groupId/milestones', validate(milestoneSchema), groupController.addMilestone.bind(groupController));
router.get('/tasks', groupController.getTasks.bind(groupController));
router.post('/tasks', validate(taskSchema), groupController.createTask.bind(groupController));
router.put('/tasks/:taskId', validate(taskSchema.partial()), groupController.updateTask.bind(groupController));
router.get('/exams', groupController.getExams.bind(groupController));
router.post('/exams', validate(examSchema), groupController.createExam.bind(groupController));

export default router;