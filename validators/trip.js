import { body } from "express-validator";
import { ValidationError } from "../errors/validation.js";

export const createTripValidator = [

  body('title')
    .notEmpty()
    .withMessage("title cannot be empty")
    .isString()
    .withMessage('Title must be a string')
    .isLength({ max: 40 })
    .withMessage("Must be less than 40 characters")
    .trim()
    .escape(),


  body('description')
    .notEmpty()
    .optional()
    .isString()
    .withMessage('Description must be a string')
    .trim()
    .escape(),


  body('startDate')
    .notEmpty()
    .withMessage("startDate cannot be empty")
    .isISO8601()
    .withMessage('Start date must be a valid date'),


  body('endDate')
    .notEmpty()
    .withMessage("endDate cannot be empty")
    .isISO8601()
    .withMessage('End date must be a valid date')

    .custom((value, { req }) => {


      if (new Date(value) < new Date(req.body.startDate)) {
        throw new ValidationError("End date must be after start date");
      }
      return true;


    }),


  body('destinations')

    .notEmpty()
    .withMessage("Destination cannot be empty")
    .isArray({ min: 1 })
    .withMessage("Must be an array with at least one item"),



  body("budget.total")
    .notEmpty()
    .withMessage("Budget total cannot be empty")
    .isNumeric()
    .withMessage("Budget total must be a number")
    .custom((value) => {
      if (value < 0) {
        throw new ValidationError("total budget must be greater than zero");
      }
      return true;
    }),


  body('budget.spent')
    .optional()
    .isNumeric()
    .withMessage("Total spend must be numeric"),


  body('budget.expenses')
    .optional()
    .isArray()
    .withMessage("Budget expenses must be an array")



]










export const updateTripValidator = [

  body('title')
    .optional()
    .isString()
    .withMessage('Title must be a string')
    .isLength({ max: 40 })
    .withMessage("Must be less than 40 characters")
    .trim()
    .escape(),


  body('description')
    .notEmpty()
    .optional()
    .isString()
    .withMessage('Description must be a string')
    .trim()
    .escape(),


  body('startDate')
    .optional()
    .isISO8601()
    .withMessage('Start date must be a valid date'),


  body('endDate')
    .optional()
    .isISO8601()
    .withMessage('End date must be a valid date')

    .custom((value, { req }) => {


      if (new Date(value) < new Date(req.body.startDate)) {
        throw new ValidationError("End date must be after start date");
      }
      return true;


    }),


  body('destinations')

    .optional()
    .isArray({ min: 1 })
    .withMessage("Must be an array with at least one item"),



  body("budget.total")
    .optional()
    .isNumeric()
    .withMessage("Budget total must be a number")
    .custom((value) => {
      if (value < 0) {
        throw new ValidationError("total budget must be greater than zero");
      }
      return true;
    }),

  body('budget.spent')
    .optional()
    .isNumeric()
    .withMessage("Total spend must be numeric"),


  body('budget.expenses')
    .optional()
    .isArray()
    .withMessage("Budget expenses must be an array")



]