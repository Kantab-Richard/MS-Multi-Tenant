const express = require('express');
const router = express.Router();
const tenantController = require('../controllers/tenant.controller');
const authMiddleware = require('../middleware/auth');


router.get('/tenants', authMiddleware, tenantController.getTenants);
router.post('/tenants', authMiddleware, tenantController.createTenant);
router.get('/tenants/:id', authMiddleware, tenantController.getTenantById);

module.exports = router;