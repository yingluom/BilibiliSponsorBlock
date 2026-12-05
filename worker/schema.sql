CREATE TABLE public_segments (
  videoID TEXT NOT NULL,
  cid TEXT NOT NULL,
  startTime REAL NOT NULL CHECK(startTime >= 0),
  endTime REAL NOT NULL CHECK(endTime > startTime),
  category TEXT NOT NULL,
  PRIMARY KEY(videoID, cid, startTime, endTime, category)
) WITHOUT ROWID;

