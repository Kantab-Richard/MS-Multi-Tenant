require('dotenv').config();
const express = require('express');
const cors = require('cors');

const tenantRoutes = require('./routes/tenant.routes');
const userRoutes = require('./routes/user.routes');
const schoolRoutes = require('./routes/school.routes');
const courseRoutes = require('./routes/course.routes');
const subjectRoutes = require('./routes/subject.routes');
const studentRoutes = require('./routes/student.routes');
const teacherRoutes = require('./routes/teacher.routes');
const examRoutes = require('./routes/exam.routes');
const questionRoutes = require('./routes/question.routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));


// API Routes
app.use('/api', tenantRoutes);
app.use('/api', userRoutes);
app.use('/api', schoolRoutes);
app.use('/api', courseRoutes);
app.use('/api', subjectRoutes);
app.use('/api', studentRoutes);
app.use('/api', teacherRoutes);
app.use('/api', examRoutes);
app.use('/api', questionRoutes);


// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

module.exports = app;