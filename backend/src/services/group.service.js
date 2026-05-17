import prisma from '../utils/prisma.js';
import logger from '../utils/logger.js';

export class GroupService {
  async createGroup(userId, data) {
    const group = await prisma.group.create({
      data: {
        name: data.name,
        description: data.description,
        subject: data.subject,
        isPublic: data.isPublic,
        ownerId: userId,
        members: {
          create: {
            userId,
            role: 'admin',
          },
        },
      },
      include: {
        members: true,
      },
    });

    logger.info(`Group created: ${group.name} by user ${userId}`);
    return group;
  }

  async getUserGroups(userId) {
    const memberships = await prisma.groupMember.findMany({
      where: { userId },
      include: {
        group: {
          include: {
            members: true,
            _count: {
              select: { members: true, messages: true },
            },
          },
        },
      },
    });

    return memberships.map(m => m.group);
  }

  async getPublicGroups(limit = 20, offset = 0) {
    return prisma.group.findMany({
      where: { isPublic: true },
      include: {
        members: {
          take: 5,
        },
        _count: {
          select: { members: true },
        },
      },
      skip: offset,
      take: limit,
      orderBy: { createdAt: 'desc' },
    });
  }

  async getGroupDetails(groupId) {
    return prisma.group.findUnique({
      where: { id: groupId },
      include: {
        members: {
          include: { user: true },
        },
        resources: {
          orderBy: { createdAt: 'desc' },
        },
        milestones: {
          orderBy: { dueDate: 'asc' },
        },
        messages: {
          take: 50,
          orderBy: { createdAt: 'desc' },
          include: { user: true },
        },
      },
    });
  }

  async joinGroup(userId, groupId) {
    const existing = await prisma.groupMember.findUnique({
      where: {
        userId_groupId: { userId, groupId },
      },
    });

    if (existing) {
      throw new Error('Already a member');
    }

    return prisma.groupMember.create({
      data: {
        userId,
        groupId,
        role: 'member',
      },
    });
  }

  async addResource(groupId, userId, title, type, url) {
    return prisma.resource.create({
      data: {
        title,
        type,
        url,
        groupId,
        uploadedBy: userId,
      },
    });
  }

  async addMilestone(groupId, title, dueDate, description = null) {
    return prisma.milestone.create({
      data: {
        title,
        description,
        dueDate: new Date(dueDate),
        groupId,
      },
    });
  }

  async updateMilestoneStatus(milestoneId, completed) {
    return prisma.milestone.update({
      where: { id: milestoneId },
      data: { completed },
    });
  }

  async addTask(userId, data) {
    return prisma.task.create({
      data: {
        title: data.title,
        priority: data.priority,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        userId,
      },
    });
  }

  async getUserTasks(userId) {
    return prisma.task.findMany({
      where: { userId },
      orderBy: { dueDate: 'asc' },
    });
  }

  async updateTask(taskId, data) {
    return prisma.task.update({
      where: { id: taskId },
      data: {
        completed: data.completed,
        title: data.title,
        priority: data.priority,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
      },
    });
  }

  async addExam(userId, data) {
    return prisma.exam.create({
      data: {
        title: data.title,
        subject: data.subject,
        date: new Date(data.date),
        priority: data.priority,
        userId,
      },
    });
  }

  async getUserExams(userId) {
    return prisma.exam.findMany({
      where: { userId },
      orderBy: { date: 'asc' },
    });
  }
}