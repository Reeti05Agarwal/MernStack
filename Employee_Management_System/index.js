
const express = require("express");
const app = express();
app.use(express.json());

app.listen(5000, () => {
    console.log("Server Running on port 5000");
})

let employees = [];
let idCount = 1;


app.post("/employee/add", (req, res) => {
    const employee = {
        id: idCount++,
        name: req.body.name,
        department: req.body.department,
        salary: req.body.salary
    }
    employees.push(employee);
    res.status(201).json(employee);
});

app.get("/employees", (req, res) => {
    res.json(employees);
}); 

app.get("/employees/department/:department", (req, res) => {
    const index = employees.filter(employees => employees.department === req.params.department)
    if (!index){
        return res.status(404).json({error : "Employee Not Found"})
    }
    res.json(index)
});

app.put("/employees/:id", (req, res) => {
    const update = employees.find(employees => employees.id == req.params.id);
    if (!update){
        return res.status(404).json({error : "Employee Not Found"})
    }
    update.salary = req.body.salary ;
    res.json(update);
}); 

 
app.delete("/employees/:id", (req, res) => { 
    const index = employees.findIndex(employees => employees.id == req.params.id);

    if (index == -1){
        return res.status(404).json({error: "Item not found"});
    }

    employees.splice(index, 1);
    res.json(employees);
    res.status(204).send();
});
 