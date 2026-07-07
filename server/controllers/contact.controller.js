import Contact from "../models/contact.model.js";


// GET all contacts
export const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.json(contacts);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
};


// GET contact by id
export const getContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        res.json(contact);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
};


// POST contact
export const createContact = async (req, res) => {
    try {
        const contact = new Contact(req.body);
        await contact.save();
        res.json(contact);
    } catch(err) {
        res.status(500).json({error: err.message});
    }
};


// PUT contact
export const updateContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );

        res.json(contact);

    } catch(err){
        res.status(500).json({error:err.message});
    }
};


// DELETE contact
export const deleteContact = async(req,res)=>{
    try{
        await Contact.findByIdAndDelete(req.params.id);
        res.json({message:"Contact deleted"});
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
};


// DELETE all
export const deleteContacts = async(req,res)=>{
    try{
        await Contact.deleteMany();
        res.json({message:"All contacts deleted"});
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
};