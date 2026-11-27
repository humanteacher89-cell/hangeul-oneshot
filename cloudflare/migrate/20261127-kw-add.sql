-- 낱말(2026-11-27): 찾기에만 쓰는 자유 낱말. 분류 칸이 아니다
ALTER TABLE materials ADD COLUMN kw TEXT NOT NULL DEFAULT '';
