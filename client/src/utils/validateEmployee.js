const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;
const ALLOWED_STATUSES = ['Active', 'Inactive'];

export const validateEmployee = (values) => {
  const errors = {};

  if (!values.name?.trim()) {
    errors.name = 'Name is required';
  }

  if (!values.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address';
  }

  if (!String(values.phone ?? '').trim()) {
    errors.phone = 'Phone number is required';
  } else if (!PHONE_REGEX.test(String(values.phone).trim())) {
    errors.phone = 'Phone number must be exactly 10 digits';
  }

  if (!values.department?.trim()) {
    errors.department = 'Department is required';
  }

  if (!values.designation?.trim()) {
    errors.designation = 'Designation is required';
  }

  if (!values.joiningDate) {
    errors.joiningDate = 'Joining date is required';
  } else if (Number.isNaN(Date.parse(values.joiningDate))) {
    errors.joiningDate = 'Please provide a valid joining date';
  }

  if (values.status && !ALLOWED_STATUSES.includes(values.status)) {
    errors.status = 'Status must be Active or Inactive';
  }

  return errors;
};

