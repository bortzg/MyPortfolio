import Project from "../models/project.model.js";


// Get all projects
export const getProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Get project by ID
export const getProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        if (!project) {
            return res.status(404).json({ message: "Project not found" });
        }

        res.json(project);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Create project
export const createProject = async (req, res) => {
    try {
        const project = new Project(req.body);

        await project.save();

        res.status(201).json(project);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Update project
export const updateProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(project);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Delete project by ID
export const deleteProject = async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);

        res.json({
            message: "Project deleted"
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Delete all projects
export const deleteProjects = async (req, res) => {
    try {
        await Project.deleteMany();

        res.json({
            message: "All projects deleted"
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};