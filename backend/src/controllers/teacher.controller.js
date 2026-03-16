const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getTeachers = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
  try {
    const teachers = await prisma.teacher.findMany({
        skip,
        take: parseInt(limit),
        where: { school: { tenantId: req.tenantId } },
    });
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch teachers' });
  }
};

exports.createTeacher = async (req, res) => {
  const { name, userId, schoolId } = req.body;
  try {
    const teacher = await prisma.teacher.create({
      data: { name, userId, schoolId },
    });
    res.status(201).json(teacher);
  } catch (error) {
    res.status(400).json({ error: 'Teacher could not be created' });
  }
};