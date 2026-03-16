const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getSubjects = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
  try {
    const subjects = await prisma.subject.findMany({
        skip,
        take: parseInt(limit),
        where: { course: { school: { tenantId: req.tenantId } } },
    });
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch subjects' });
  }
};

exports.createSubject = async (req, res) => {
  const { name, courseId } = req.body;
  try {
    const subject = await prisma.subject.create({
      data: { name, courseId },
    });
    res.status(201).json(subject);
  } catch (error) {
    res.status(400).json({ error: 'Subject could not be created' });
  }
};