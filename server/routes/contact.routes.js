import express from "express";

import {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact,
    deleteContacts
} from "../controllers/contact.controller.js";


const router = express.Router();


router.route("/api/contacts")
    .get(getContacts)
    .post(createContact)
    .delete(deleteContacts);


router.route("/api/contacts/:id")
    .get(getContact)
    .put(requireSignin, isAdmin, updateContact)
    .delete(requireSignin, isAdmin, deleteContact);


export default router;