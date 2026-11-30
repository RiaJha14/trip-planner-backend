import { body } from "express-validator";

const createUserValidator = [

  body('name')

    .notEmpty()
    .withMessage('Name cannot be empty')
    .isAlpha()
    .withMessage('Name can contain only letters')
    .trim()
    .escape(),



  body('address')

    .optional()
    .isString()
    .withMessage('Address must contain String ')
    .trim()
    .escape(),


  body('password')

    .notEmpty()
    .withMessage('Fill Password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters'),
  


    body('email')

    .notEmpty()
    .withMessage('email is required')
    .isEmail()
    .withMessage('Please enter email with proper format')

]