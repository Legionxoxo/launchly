const fs = require('fs');
const csv = require('csv-parser');
const { Pool } = require('pg');
require('dotenv').config({ path: '../.env' });

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

const csvFilePath = process.argv[2] || 'data.csv';

async function importData() {
    const results = [];

    fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', async () => {
            console.log(`Parsed ${results.length} rows from CSV.`);

            const client = await pool.connect();
            try {
                await client.query('BEGIN');

                for (const row of results) {
                    // Check for duplicates based on video_url
                    const checkQuery = 'SELECT id FROM saas_projects WHERE video_url = $1';
                    const checkRes = await client.query(checkQuery, [row.video_url]);

                    if (checkRes.rows.length > 0) {
                        console.log(`Skipping duplicate: ${row.product_name} (${row.video_url})`);
                        continue;
                    }

                    const query = `
            INSERT INTO saas_projects 
            (product_name, video_url, pitch, category, target_audience, founder_name, website_url, pricing_model, launch_date, approved)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
            RETURNING id;
          `;

                    const values = [
                        row.product_name,
                        row.video_url,
                        row.one_liner, // Mapping one_liner to pitch
                        row.category,
                        row.target_audience,
                        row.founder_name,
                        row.website_url,
                        row.pricing_model,
                        row.launch_date || null,
                        true // Auto-approve imported items
                    ];

                    await client.query(query, values);
                    console.log(`Imported: ${row.product_name}`);
                }

                await client.query('COMMIT');
                console.log('Import successful!');
            } catch (e) {
                await client.query('ROLLBACK');
                console.error('Error importing data:', e);
            } finally {
                client.release();
                pool.end();
            }
        });
}

importData();
