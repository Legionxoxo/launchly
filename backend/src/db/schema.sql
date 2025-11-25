CREATE TABLE IF NOT EXISTS saas_projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_name TEXT NOT NULL,
  video_url TEXT NOT NULL,
  video_type TEXT, -- 'youtube', 'x', 'vimeo', 'loom', 'unknown'
  pitch TEXT,
  category TEXT,
  target_audience TEXT,
  founder_name TEXT,
  website_url TEXT,
  pricing_model TEXT,
  launch_date DATE,
  approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Index for faster lookups if needed
CREATE INDEX IF NOT EXISTS idx_saas_projects_approved ON saas_projects(approved);
