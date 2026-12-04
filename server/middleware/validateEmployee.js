import { AppError } from './errorHandler.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;
const ALLOWED_STATUSES = ['Active', 'Inactive'];

const validateEmployee = (req, res, next) => {
  const { name, email, phone, department, designation, joiningDate, status } = req.body || {};
  const errors = {};

  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.name = 'Name is required';
  }

  if (!email || typeof email !== 'string' || !email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please provide a valid email address';
  }

  if (phone === undefined || phone === null || String(phone).trim() === '') {
    errors.phone = 'Phone number is required';
  } else if (!PHONE_REGEX.test(String(phone).trim())) {
    errors.phone = 'Phone number must be exactly 10 digits';
  }

  if (!department || typeof department !== 'string' || !department.trim()) {
    errors.department = 'Department is required';
  }

  if (!designation || typeof designation !== 'string' || !designation.trim()) {
    errors.designation = 'Designation is required';
  }

  if (!joiningDate || String(joiningDate).trim() === '') {
    errors.joiningDate = 'Joining date is required';
  } else if (Number.isNaN(Date.parse(joiningDate))) {
    errors.joiningDate = 'Please provide a valid joining date';
  }

  if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
    errors.status = 'Status must be Active or Inactive';
  }

  if (Object.keys(errors).length > 0) {
    return next(new AppError('Validation failed', 400, errors));
  }

  next();
};

export default validateEmployee;
