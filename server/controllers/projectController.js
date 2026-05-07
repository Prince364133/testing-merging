const Project = require('../models/Project');

// --- DEVELOPMENT BYPASS START ---
// Memory storage for projects when DB is down
let mockProjects = [
    {
        _id: 'p1',
        title: 'Project Alpha',
        description: 'A cutting-edge research project focusing on AI integration.',
        status: 'active',
        owner: { _id: 'mock_admin_id', name: 'Dev Admin' },
        members: ['mock_admin_id'],
        deadline: '2026-06-01'
    }
];
// --- DEVELOPMENT BYPASS END ---

exports.createProject = async (req, res) => {
    // --- DEVELOPMENT BYPASS START ---
    const { title, description, deadline } = req.body;
    const newProject = {
        _id: 'p' + (mockProjects.length + 1),
        title,
        description,
        deadline,
        status: 'active',
        owner: { _id: req.user._id, name: req.user.name },
        members: [req.user._id]
    };
    mockProjects.push(newProject);
    console.log('Dev Bypass: Created project', newProject.title);
    return res.status(201).json(newProject);
    // --- DEVELOPMENT BYPASS END ---

    try {
        const project = await Project.create({
            title,
            description,
            deadline,
            owner: req.user._id,
            members: [req.user._id]
        });
        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProjects = async (req, res) => {
    // --- DEVELOPMENT BYPASS START ---
    console.log('Dev Bypass: Fetching mock projects');
    return res.json(mockProjects);
    // --- DEVELOPMENT BYPASS END ---

    try {
        const projects = await Project.find({
            $or: [
                { owner: req.user._id },
                { members: req.user._id }
            ]
        }).populate('owner', 'name email avatar');
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id)
            .populate('owner', 'name email avatar')
            .populate('members', 'name email avatar');
        
        if (!project) {
            return res.status(404).json({ message: 'Project not found' });
        }
        
        res.json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found' });

        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Only owners can update projects' });
        }

        const updatedProject = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedProject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found' });

        if (project.owner.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'Only owners can delete projects' });
        }

        await Project.findByIdAndDelete(req.params.id);
        res.json({ message: 'Project removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
