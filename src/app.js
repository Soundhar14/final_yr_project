const express = require('express');
const path = require('path');
const cors = require('cors');

const errorMiddleware = require('./middleware/error.middleware');
const { authMiddleware } = require('./middleware/authMiddleware');

const authRoutes = require('./routes/auth.routes');
const teamRoutes = require('./routes/team.routes');
const projectRoutes = require('./routes/project.routes');
const issueRoutes = require('./routes/issue.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const notificationRoutes = require('./routes/notification.routes');

const sprintRoutes = require('./routes/sprint.routes');


const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/teams', teamRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/issues', issueRoutes);
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/notifications', notificationRoutes);

app.use('/api/sprints', sprintRoutes);


app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.get('/test', (req, res) => {
  console.log("🔥 TEST ROUTE HIT");
  res.send("MY SERVER WORKING");
});

app.use(authMiddleware);
app.use(errorMiddleware);

module.exports = app;   