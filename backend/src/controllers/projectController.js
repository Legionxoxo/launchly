const pool = require('../config/db');

// Get all approved projects with pagination
// Get all approved projects with pagination, search, and filtering
const getProjects = async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 9;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';
    const tag = req.query.tag || '';

    try {
        let query = 'SELECT * FROM saas_projects WHERE approved = true';
        const params = [];
        let paramIndex = 1;

        if (search) {
            query += ` AND (product_name ILIKE $${paramIndex} OR pitch ILIKE $${paramIndex})`;
            params.push(`%${search}%`);
            paramIndex++;
        }

        if (tag) {
            const tags = tag.split(',');
            query += ` AND category = ANY($${paramIndex})`;
            params.push(tags);
            paramIndex++;
        }

        query += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
        params.push(limit, offset);

        const result = await pool.query(query, params);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Get a single project by ID
const getProjectById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await pool.query(
            'SELECT * FROM saas_projects WHERE id = $1 AND approved = true',
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Project not found' });
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Export projects to CSV
const exportProjects = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM saas_projects ORDER BY created_at DESC');
        const items = result.rows;

        if (items.length === 0) {
            return res.send('');
        }

        const headers = Object.keys(items[0]).join(',');
        const rows = items.map(item => Object.values(item).map(val =>
            typeof val === 'string' ? `"${val.replace(/"/g, '""')}"` : val
        ).join(','));

        const csv = [headers, ...rows].join('\n');

        res.header('Content-Type', 'text/csv');
        res.attachment('saas_projects.csv');
        res.send(csv);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

module.exports = {
    getProjects,
    getProjectById,
    exportProjects
};
