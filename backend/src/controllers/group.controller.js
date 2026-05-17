import { GroupService } from '../services/group.service.js';
import logger from '../utils/logger.js';

const groupService = new GroupService();

export class GroupController {
  async createGroup(req, res) {
    try {
      const group = await groupService.createGroup(req.userId, req.body);
      res.status(201).json({ success: true, data: group });
    } catch (error) {
      logger.error('Create group error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async getUserGroups(req, res) {
    try {
      const groups = await groupService.getUserGroups(req.userId);
      res.json({ success: true, data: groups });
    } catch (error) {
      logger.error('Get user groups error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getPublicGroups(req, res) {
    try {
      const limit = parseInt(req.query.limit) || 20;
      const offset = parseInt(req.query.offset) || 0;
      const groups = await groupService.getPublicGroups(limit, offset);
      res.json({ success: true, data: groups });
    } catch (error) {
      logger.error('Get public groups error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async getGroupDetails(req, res) {
    try {
      const group = await groupService.getGroupDetails(req.params.groupId);
      if (!group) {
        return res.status(404).json({ success: false, error: 'Group not found' });
      }
      res.json({ success: true, data: group });
    } catch (error) {
      logger.error('Get group details error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async joinGroup(req, res) {
    try {
      const membership = await groupService.joinGroup(req.userId, req.params.groupId);
      res.json({ success: true, data: membership });
    } catch (error) {
      logger.error('Join group error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async addResource(req, res) {
    try {
      const { title, type, url } = req.body;
      const resource = await groupService.addResource(
        req.params.groupId,
        req.userId,
        title,
        type,
        url
      );
      res.status(201).json({ success: true, data: resource });
    } catch (error) {
      logger.error('Add resource error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async addMilestone(req, res) {
    try {
      const { title, description, dueDate } = req.body;
      const milestone = await groupService.addMilestone(
        req.params.groupId,
        title,
        dueDate,
        description
      );
      res.status(201).json({ success: true, data: milestone });
    } catch (error) {
      logger.error('Add milestone error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async getTasks(req, res) {
    try {
      const tasks = await groupService.getUserTasks(req.userId);
      res.json({ success: true, data: tasks });
    } catch (error) {
      logger.error('Get tasks error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async createTask(req, res) {
    try {
      const task = await groupService.addTask(req.userId, req.body);
      res.status(201).json({ success: true, data: task });
    } catch (error) {
      logger.error('Create task error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async updateTask(req, res) {
    try {
      const task = await groupService.updateTask(req.params.taskId, req.body);
      res.json({ success: true, data: task });
    } catch (error) {
      logger.error('Update task error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async getExams(req, res) {
    try {
      const exams = await groupService.getUserExams(req.userId);
      res.json({ success: true, data: exams });
    } catch (error) {
      logger.error('Get exams error:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }

  async createExam(req, res) {
    try {
      const exam = await groupService.addExam(req.userId, req.body);
      res.status(201).json({ success: true, data: exam });
    } catch (error) {
      logger.error('Create exam error:', error);
      res.status(400).json({ success: false, error: error.message });
    }
  }
}