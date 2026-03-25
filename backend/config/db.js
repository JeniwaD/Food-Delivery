import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://jeniwa:readWriteAnyDatabase@cluster0.qwafuom.mongodb.net/food-del').then(()=>console.log("DB Connected"));
}
