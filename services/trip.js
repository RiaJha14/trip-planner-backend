
import { NotFoundError } from "../errors/notFound";
import Trip from "../models/trip";


export const create = async (data)=>{
  const  result = await Trip.create(data);
  return result;
}




export const getAll = async () => {

  const result = await Trip.find({});

  return result;

}



export const getById = async (id) => {

  const result = await Trip.findById(id);

  if (!result) {
    throw new NotFoundError("Trip not found");
  }

  return result;

}






export const updateById = async (id, data) => {

  const result = await Trip.findByIdAndUpdate(id, data, {

    returnDocument: "after"

  });

  if (!result) {
    throw new NotFoundError("Trip not found while updating");
  }

  return result;

}


export const deleteById = async (id) => {

  const result = await Trip.findByIdAndDelete(id);

  if (!result) {
    throw new NotFoundError("Trip not found while deleting");
  }

  return result;

}