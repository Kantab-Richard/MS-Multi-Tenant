const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getTenants = async (req, res) => {
  try {
    const tenants = await prisma.tenant.findMany();
    res.json(tenants);
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch tenants' });
  }
};

exports.createTenant = async (req, res) => {
  const { name, domain } = req.body;
  try {
    const tenant = await prisma.tenant.create({
      data: { name, domain },
    });
    res.status(201).json(tenant);
  } catch (error) {
    res.status(400).json({ error: 'Tenant could not be created' });
  }
};

exports.getTenantById = async (req, res) => {
  const { id } = req.params;
  try {
    const tenant = await prisma.tenant.findUnique({
      where: { id },
    });
    if (tenant) {
      res.json(tenant);
    } else {
      res.status(404).json({ error: 'Tenant not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch tenant' });
  }
};