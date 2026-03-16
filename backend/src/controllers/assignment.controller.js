const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getAssignments = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
  try {
    const assignments = await prisma.assignment.findMany({
        skip,
        take: parseInt(limit),
        where: { subject: { course: { school: { tenantId: req.tenantId } } } },
    });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch assignments' });
  }
};

exports.createAssignment = async (req, res) => {
  const { name, subjectId } = req.body;
  try {
    const assignment = await prisma.assignment.create({
      data: { name, subjectId },
    });
    res.status(201).json(assignment);
  } catch (error) {
    res.status(400).json({ error: 'Assignment could not be created' });
  }
};