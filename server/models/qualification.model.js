import mongoose from "mongoose";

const qualificationSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    

    

    school: String,

    start: Date,

    completion: Date,

    description: String

});

export default mongoose.model(
    "Qualification",
    qualificationSchema
);
