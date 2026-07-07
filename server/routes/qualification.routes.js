import express from "express";

import {
    getQualifications,
    getQualification,
    createQualification,
    updateQualification,
    deleteQualification,
    deleteQualifications
} from "../controllers/qualification.controller.js";


const router = express.Router();


router.route("/api/qualifications")
    .get(getQualifications)
    .post(createQualification)
    .delete(deleteQualifications);

router.route("/api/qualifications/:id")
    .get(getQualification)
    .put(updateQualification)
    .delete(deleteQualification);

export default router;