import express from 'express';

const port = process.env.PORT || 5001;
const app = express();

//middleware functions
app.use(express.json());
app.use((req, res, next) => {
console.log(`${req.method} request made at ${req.url} -- Body: ${JSON.stringify(req.body)} `);
next();
});

//default get route
app.get('/', (req, res) => {
res.send('Hello, World!');
});

//other routes
app.get('/about', (req, res) => {
res.send('About Page');
});
app.post('/submit', (req, res) => {
res.send('Form Submitted');
});
app.put('/update', (req, res) => {
res.send('Update Successful');
});
app.delete('/delete', (req, res) => {
res.send('Delete Successful');
});

//employee routes
let employeesList = [];
app.get('/api/employees', (req, res) => {
    res.json(employeesList);
    });

app.post('/api/employees', (req, res) => {
    const { employee_id, name, email } = req.body;
    // Ensure employee_id is stored as a string
    const id = employee_id ? String(employee_id) : employee_id;
    const newEmployee = { employee_id: id, name, email };
    employeesList.push(newEmployee);
    res.status(201).json(newEmployee);
});

app.put('/api/employees/:employee_id', (req, res) => {
    const { employee_id } = req.params;
    const { name, email } = req.body;
    // Coerce types to string for a reliable comparison
    const targetId = String(employee_id);
    const updatedEmployee = { employee_id: targetId, name, email };
    employeesList = employeesList.map(employee =>
        String(employee.employee_id) === targetId ? updatedEmployee : employee
    );
    res.json(updatedEmployee);
});

app.delete('/api/employees/:employee_id', (req, res) => {
    const { employee_id } = req.params;
    const targetId = String(employee_id);
    const originalLength = employeesList.length;
    employeesList = employeesList.filter(employee => String(employee.employee_id) !== targetId);
    if (employeesList.length === originalLength) {
        return res.status(404).json({ error: 'Employee not found' });
    }
    res.status(204).send();
});

//error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});
//default route
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});


app.listen(port, () => {
console.log(`Server is running on http://localhost:${port}`);
});

export default app;