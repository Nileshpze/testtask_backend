const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/leads', auth, (req, res) => {
  const leads = [
    { id: 1, name: 'Acme Corporation', contact: 'John Smith', email: 'john@acme.com', status: 'Hot', value: '$50,000' },
    { id: 2, name: 'Tech Solutions Inc', contact: 'Sarah Johnson', email: 'sarah@techsol.com', status: 'Warm', value: '$35,000' },
    { id: 3, name: 'Global Enterprises', contact: 'Mike Davis', email: 'mike@global.com', status: 'Cold', value: '$20,000' },
    { id: 4, name: 'Innovation Labs', contact: 'Emily Chen', email: 'emily@innovate.com', status: 'Hot', value: '$75,000' },
    { id: 5, name: 'Digital Dynamics', contact: 'Robert Wilson', email: 'robert@digital.com', status: 'Warm', value: '$45,000' }
  ];
  
  res.json(leads);
});

router.get('/tasks', auth, (req, res) => {
  const tasks = [
    { id: 1, title: 'Follow up with Acme Corp', priority: 'High', dueDate: '2024-04-01', status: 'Pending' },
    { id: 2, title: 'Prepare quarterly report', priority: 'Medium', dueDate: '2024-04-05', status: 'In Progress' },
    { id: 3, title: 'Schedule team meeting', priority: 'Low', dueDate: '2024-04-03', status: 'Completed' },
    { id: 4, title: 'Review contract proposal', priority: 'High', dueDate: '2024-03-30', status: 'Pending' },
    { id: 5, title: 'Update CRM database', priority: 'Medium', dueDate: '2024-04-07', status: 'In Progress' }
  ];
  
  res.json(tasks);
});

router.get('/users', auth, (req, res) => {
  const users = [
    { id: 1, name: 'Alice Johnson', role: 'Sales Manager', email: 'alice@company.com', status: 'Active' },
    { id: 2, name: 'Bob Williams', role: 'Developer', email: 'bob@company.com', status: 'Active' },
    { id: 3, name: 'Carol Martinez', role: 'Designer', email: 'carol@company.com', status: 'Active' },
    { id: 4, name: 'David Brown', role: 'Marketing Lead', email: 'david@company.com', status: 'Away' },
    { id: 5, name: 'Eva Garcia', role: 'Product Manager', email: 'eva@company.com', status: 'Active' }
  ];
  
  res.json(users);
});

module.exports = router;
