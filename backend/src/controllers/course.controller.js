const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getCourses = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const skip = (page - 1) * limit;
  try {
    const courses = await prisma.course.findMany({
        skip,
        take: parseInt(limit),
        where: { school: { tenantId: req.tenantId } },
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch courses' });
  }
};

exports.createCourse = async (req, res) => {
  const { name, schoolId } = req.body;
  try {
    const course = await prisma.course.create({
      data: { name, schoolId },
    });
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ error: 'Course could not be created' });
  }
};