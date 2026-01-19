import express from 'express';
import usersRouter from './routes/users.routes.js';
import todosRouter from './routes/todos.routes.js';

const app =express();

app.use(express.json());

app.use('/users',usersRouter);
app.use('/todos',todosRouter);












app.listen(3000,()=>{
    console.log("server is running on port 3000");
})