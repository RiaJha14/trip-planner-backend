import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {

    name: {

      type: String,
      required: true,
      trim: true

    },

    amount: {

      type: Number,
      required: true,

    },

    date: {
      type: Date,
      default: Date.now,
    }


  }




)

const budgetSchema = new mongoose.Schema(



  {


    total: {

      type: Number,
      required: true,
    },


    spent: {


      type: Number,
      default: 0,
    },

    expenses: [expenseSchema],



  }
);
const tripSchema = new mongoose.Schema(
  {

    title: {
      type: String,
      required: true

    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    startDate: {
      type: Date,
      required: true
    },

    endDate: {
      type: Date,
      required: true
    },

    destinations: [

      {

        type: String,
        required: true,
        trim: true
      }


    ],



    budget: budgetSchema,

    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },


    collaborators: [


      {

        type: mongoose.Schema.Types.ObjectId,
        required: true,

      }
    ]

  },

  {
    timeStamps: true,
  }

)

const Trip = mongoose.model("Trip", tripSchema);

export default Trip;




