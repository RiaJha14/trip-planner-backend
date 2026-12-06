import { validationResult } from "express-validator"
import { ValidationError } from "../errors/validation.js";

export const Validate = (req, res, next) => {

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return next(new ValidationError
      ("Validation failed", errors.array()));
  
    }
    next();
}
