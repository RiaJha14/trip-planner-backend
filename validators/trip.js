const tripValidation = [

body('title')
.isString()
.withMessage('Title must be a string')
.trim()
.escape(),



body('description')
.isString()
.withMessage('Description must be a string')
.trim()
.escape(),



body('startDate')
.isDate()
.withMessage('Start date must be a valid date')
.escape(),


body('endDate')
.isDate()
.withMessage('End date must be a valid date')
.escape(),


body('destinations')[
.withMessage('Destinations must be a string')
.trim()   
.escape(),
]
]