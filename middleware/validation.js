const { body, validationResult } = require('express-validator');

const validateForm = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Name must be between 1-100 characters'),
  
  body('lookingFor')
    .isIn(['Bride (Girl)', 'Groom (Boy)'])
    .withMessage('Looking for must be either Bride (Girl) or Groom (Boy)'),
  
  body('dateOfBirth')
    .isISO8601()
    .withMessage('Date of birth must be a valid date')
    .custom((value) => {
      if (new Date(value) >= new Date()) {
        throw new Error('Date of birth must be in the past');
      }
      return true;
    }),
  
  body('timeOfBirth')
    .optional({ checkFalsy: true })
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage('Time of birth must be in HH:MM format'),
  
  body('caste')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Caste must be between 1-100 characters'),
  
  body('subCaste')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Sub caste cannot exceed 100 characters'),
  
  body('birthDay')
    .isIn(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
    .withMessage('Birth day must be a valid day of the week'),
  
  body('natchathiram')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Natchathiram must be between 1-100 characters'),
  
  body('lakanam')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Lakanam must be between 1-100 characters'),
  
  body('qualification')
    .trim()
    .isLength({ min: 1, max: 200 })
    .withMessage('Qualification must be between 1-200 characters'),
  
  body('height')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 1, max: 20 })
    .withMessage('Height must be between 1-20 characters'),
  
  body('fatherName')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Father\'s name must be between 1-100 characters'),
  
  body('motherName')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Mother\'s name must be between 1-100 characters'),
  
  body('siblings')
    .optional()
    .trim()
    .isLength({ max: 200 })
    .withMessage('Siblings information cannot exceed 200 characters'),
  
  body('occupation')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Occupation must be between 1-100 characters'),
  
  body('salary')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Salary cannot exceed 50 characters'),
  
  body('propertyDetails')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Property details cannot exceed 500 characters'),
  
  body('houseAddress')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('House address must be between 1-500 characters'),
  
  body('expectations')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Expectations cannot exceed 1000 characters'),
  
  body('mobile')
    .matches(/^[6-9]\d{9}$/)
    .withMessage('Mobile must be a valid 10-digit Indian number'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }
    next();
  }
];

module.exports = { validateForm };