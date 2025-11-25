# Database Update Guide

This guide explains how to import data into the `saas_projects` database table from a CSV file.

## Prerequisites

- Node.js installed
- PostgreSQL database running and accessible
- `.env` file in the `backend` directory with `DATABASE_URL` configured

## CSV Format

The CSV file should have the following headers:

- `product_name` (Required)
- `video_url` (Required, used for duplicate checking)
- `one_liner` (Mapped to `pitch`)
- `category`
- `target_audience`
- `founder_name`
- `website_url`
- `pricing_model`
- `launch_date` (Format: YYYY-MM-DD)

### Example CSV Content

```csv
product_name,video_url,one_liner,category,target_audience,founder_name,website_url,pricing_model,launch_date
My SaaS,https://youtube.com/watch?v=123,Best tool ever,SaaS,Founders,Alice,https://mysaas.com,Freemium,2023-01-01
```

## Running the Import Script

The import script is located at `backend/scripts/import.js`.

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```

2.  Run the script with the path to your CSV file:
    ```bash
    node scripts/import.js path/to/your/data.csv
    ```
    *If no file path is provided, it defaults to `data.csv`.*

## Duplicate Handling

The script automatically checks for duplicates before inserting.

- **Criteria**: It checks if the `video_url` already exists in the database.
- **Action**: If a duplicate is found, it skips that row and logs a message: `Skipping duplicate: [Product Name] ([Video URL])`.
- **New Records**: Only new records (unique `video_url`) are inserted.

## Troubleshooting

- **Connection Error**: Ensure your `.env` file has the correct `DATABASE_URL`.
- **CSV Parsing Error**: Ensure your CSV is valid and has the correct headers.