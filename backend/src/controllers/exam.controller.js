const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getExams = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
  try {
    const exams = await prisma.exam.findMany({
        skip,
        take: parseInt(limit),
        where: { subject: { course: { school: { tenantId: req.tenantId } } } },
    });
    res.json(exams);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch exams' });
  }
};

exports.createExam = async (req, res) => {
  const { name, subjectId } = req.body;
  try {
    const exam = await prisma.exam.create({
      data: { name, subjectId },
    });
    res.status(201).json(exam);
  } catch (error) {
    res.status(400).json({ error: 'Exam could not be created' });
  }
};