const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getStudents = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
  try {
    const students = await prisma.student.findMany({
        skip,
        take: parseInt(limit),
        where: { school: { tenantId: req.tenantId } },
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch students' });
  }
};

exports.createStudent = async (req, res) => {
  const { name, userId, schoolId } = req.body;
  try {
    const student = await prisma.student.create({
      data: { name, userId, schoolId },
    });
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ error: 'Student could not be created' });
  }
};