import express from "express";

import {
    getQualifications,
    getQualification,
    createQualification,
    updateQualification,
    deleteQualification,
    deleteQualifications
} from "../controllers/qualification.controller.js";

import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

router.route("/api/qualifications")
    .get(getQualifications)
    .post(createQualification)
    .delete(
        authCtrl.requireSignin,
        authCtrl.isAdmin,
        deleteQualifications
    );

router.route("/api/qualifications/:id")
    .get(getQualification)
    .put(
        authCtrl.requireSignin,
        authCtrl.isAdmin,
        updateQualification
    )
    .delete(
        authCtrl.requireSignin,
        authCtrl.isAdmin,
        deleteQualification
    );

export default router;