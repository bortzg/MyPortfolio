import express from "express";

import {
    getProjects,
    getProject,
    createProject,
    updateProject,
    deleteProject,
    deleteProjects
} from "../controllers/project.controller.js";

const router = express.Router();

router.route("/api/projects")
    .get(getProjects)
    .post(createProject)
    .delete(deleteProjects);

router.route("/api/projects/:id")
    .get(getProject)
    .put(updateProject)
    .delete(deleteProject);

export default router;