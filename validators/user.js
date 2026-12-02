import { body } from "express-validator";
import User from "../models/user";
import { ValidationError } from "../errors/validation";
import { Validate } from "./validate";

export const createUserValidator = [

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
    .withMessage('Email must be a valid email address')

    .custom(async (value) => {

      const user = await User.findOne
        ({ email: value });

      if (user) {
        throw new ValidationError("User already exists");
      }
      return true;
    })
    ,Validate

]


 export const updateUserValidator = [

  body('name')

    .optional()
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

    .optional()
    .notEmpty()
    .withMessage('Fill Password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters'),



  body('email')

    .optional()
    .withMessage('email is required')
    .isEmail()
    .withMessage('Email must be a valid email address')

    .custom(async (value) => {

      const user = await User.findOne
        ({ email: value });

      if (user) {
        throw new ValidationError("User already exists");
      }
      return true;
    })
    ,Validate

]

