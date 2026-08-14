import express from "express";

import {
    getContacts,
    getContact,
    createContact,
    updateContact,
    deleteContact,
    deleteContacts
} from "../controllers/contact.controller.js";

import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

router.route("/api/contacts")
    .get(getContacts)
    .post(createContact)
    .delete(
        authCtrl.requireSignin,
        authCtrl.isAdmin,
        deleteContacts
    );

router.route("/api/contacts/:id")
    .get(getContact)
    .put(
        authCtrl.requireSignin,
        authCtrl.isAdmin,
        updateContact
    )
    .delete(
        authCtrl.requireSignin,
        authCtrl.isAdmin,
        deleteContact
    );

export default router;