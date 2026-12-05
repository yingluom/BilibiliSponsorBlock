CREATE TABLE IF NOT EXISTS community_marks (
  videoID TEXT NOT NULL, cid TEXT NOT NULL, startTime REAL NOT NULL, endTime REAL NOT NULL,
  category TEXT NOT NULL, action TEXT NOT NULL, createdAt INTEGER NOT NULL,
  PRIMARY KEY(videoID,cid,startTime,endTime,category,action)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS community_votes (
  videoID TEXT NOT NULL, cid TEXT NOT NULL, target TEXT NOT NULL, actor TEXT NOT NULL,
  kind TEXT NOT NULL, choice TEXT NOT NULL,
  PRIMARY KEY(videoID,cid,target,actor,kind)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS community_budget (
  bucket TEXT PRIMARY KEY NOT NULL, n INTEGER NOT NULL
) WITHOUT ROWID;
