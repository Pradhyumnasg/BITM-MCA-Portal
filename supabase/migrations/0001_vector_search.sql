-- Enable the pgvector extension to work with embedding vectors
CREATE EXTENSION IF NOT EXISTS vector;

-- Create a table to store your website content documents
CREATE TABLE IF NOT EXISTS site_content (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    embedding vector(1536) -- 1536 is the dimension for openai text-embedding-ada-002 or text-embedding-3-small
);

-- Enable RLS for site_content
ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Enable read access for all users" ON site_content FOR SELECT USING (true);

-- Create a function to similarity search for the AI chatbot
CREATE OR REPLACE FUNCTION match_site_content (
  query_embedding vector(1536),
  match_threshold float,
  match_count int
)
RETURNS TABLE (
  id UUID,
  title TEXT,
  content TEXT,
  url TEXT,
  similarity float
)
LANGUAGE sql STABLE
AS $$
  SELECT
    site_content.id,
    site_content.title,
    site_content.content,
    site_content.url,
    1 - (site_content.embedding <=> query_embedding) AS similarity
  FROM site_content
  WHERE 1 - (site_content.embedding <=> query_embedding) > match_threshold
  ORDER BY site_content.embedding <=> query_embedding
  LIMIT match_count;
$$;
