const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getQuestions = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
  try {
    const questions = await prisma.question.findMany({
        skip,
        take: parseInt(limit),
        where: { exam: { subject: { course: { school: { tenantId: req.tenantId } } } } },
    });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch questions' });
  }
};

exports.createQuestion = async (req, res) => {
  const { text, options, correctAnswer, examId } = req.body;
  try {
    const question = await prisma.question.create({
      data: { text, options, correctAnswer, examId },
    });
    res.status(201).json(question);
  } catch (error) {
    res.status(400).json({ error: 'Question could not be created' });
  }
};