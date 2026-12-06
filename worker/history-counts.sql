-- Refresh after a verified historical import. Each snapshot is replaced atomically.
CREATE TABLE IF NOT EXISTS history_counts (id INTEGER PRIMARY KEY CHECK(id=1), counts TEXT NOT NULL, refreshed TEXT NOT NULL);
INSERT OR REPLACE INTO history_counts
SELECT 1,json_group_object(category,n),strftime('%Y-%m-%dT%H:%M:%SZ','now')
FROM (SELECT category,count(*) n FROM public_segments GROUP BY category);
