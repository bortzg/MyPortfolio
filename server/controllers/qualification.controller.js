import Qualification from "../models/qualification.model.js";


// Get all qualifications
export const getQualifications = async (req, res) => {
    try {
        const qualifications = await Qualification.find();

        res.json(qualifications);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Get qualification by ID
export const getQualification = async (req, res) => {
    try {
        const qualification = await Qualification.findById(req.params.id);

        if (!qualification) {
            return res.status(404)
                .json({ message: "Qualification not found" });
        }

        res.json(qualification);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Create qualification
export const createQualification = async (req, res) => {
    try {

        const qualification = new Qualification(req.body);

        await qualification.save();

        res.status(201).json(qualification);

    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};


// Update qualification
export const updateQualification = async (req, res) => {
    try {

        const qualification =
            await Qualification.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new:true }
            );

        res.json(qualification);

    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};


// Delete qualification
export const deleteQualification = async(req,res)=>{
    try {

        await Qualification.findByIdAndDelete(req.params.id);

        res.json({
            message:"Qualification deleted"
        });

    } catch(err){
        res.status(500).json({error:err.message});
    }
};


// Delete all qualifications
export const deleteQualifications = async(req,res)=>{
    try{

        await Qualification.deleteMany();

        res.json({
            message:"All qualifications deleted"
        });

    }catch(err){
        res.status(500).json({error:err.message});
    }
};