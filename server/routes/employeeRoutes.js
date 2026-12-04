import { Router } from 'express';
import validateEmployee from '../middleware/validateEmployee.js';
import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from '../controllers/employeeController.js';

const employeesRouter = Router();

employeesRouter.get('/', getEmployees);
employeesRouter.post('/', validateEmployee, createEmployee);
employeesRouter.get('/:id', getEmployeeById);
employeesRouter.put('/:id', validateEmployee, updateEmployee);
employeesRouter.delete('/:id', deleteEmployee);

export default employeesRouter;
