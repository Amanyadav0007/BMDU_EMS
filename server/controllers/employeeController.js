import Employee from '../models/Employee.js';
import { AppError } from '../middleware/errorHandler.js';

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const buildEmployeePayload = (body) => {
  const payload = {
    name: body.name,
    email: body.email,
    phone: String(body.phone).trim(),
    department: body.department,
    designation: body.designation,
    joiningDate: body.joiningDate,
  };

  if (body.status !== undefined) {
    payload.status = body.status;
  }

  return payload;
};

// POST /api/employees
export const createEmployee = asyncHandler(async (req, res) => {
  const employee = await Employee.create(buildEmployeePayload(req.body));

  res.status(201).json({
    success: true,
    data: employee,
  });
});

// GET /api/employees?search=&status=
export const getEmployees = asyncHandler(async (req, res) => {
  const { search, status } = req.query;
  const query = {};

  if (status && status.trim()) {
    query.status = status.trim();
  }

  if (search && search.trim()) {
    const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    query.$or = [
      { name: regex },
      { email: regex },
      { department: regex },
      { designation: regex },
      { phone: regex },
    ];
  }

  const employees = await Employee.find(query).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: employees.length,
    data: employees,
  });
});

// GET /api/employees/:id
export const getEmployeeById = asyncHandler(async (req, res, next) => {
  const employee = await Employee.findById(req.params.id);

  if (!employee) {
    return next(new AppError('Employee not found', 404));
  }

  res.status(200).json({
    success: true,
    data: employee,
  });
});

// PUT /api/employees/:id
export const updateEmployee = asyncHandler(async (req, res, next) => {
  const employee = await Employee.findByIdAndUpdate(
    req.params.id,
    buildEmployeePayload(req.body),
    { new: true, runValidators: true }
  );

  if (!employee) {
    return next(new AppError('Employee not found', 404));
  }

  res.status(200).json({
    success: true,
    data: employee,
  });
});

// DELETE /api/employees/:id
export const deleteEmployee = asyncHandler(async (req, res, next) => {
  const employee = await Employee.findByIdAndDelete(req.params.id);

  if (!employee) {
    return next(new AppError('Employee not found', 404));
  }

  res.status(200).json({
    success: true,
    message: 'Employee deleted successfully',
    data: employee,
  });
});
