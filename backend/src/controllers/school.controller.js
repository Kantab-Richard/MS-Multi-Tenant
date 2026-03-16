const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getSchools = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
  try {
    const schools = await prisma.school.findMany({
        skip,
        take: parseInt(limit),
        where: { tenantId: req.tenantId }
    });
    res.json(schools);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch schools' });
  }
};

exports.createSchool = async (req, res) => {
  const { name } = req.body;
  try {
    const school = await prisma.school.create({
      data: { name, tenantId: req.tenantId },
    });
    res.status(201).json(school);
  } catch (error) {
    res.status(400).json({ error: 'School could not be created' });
  }
};