-- 교사용(2026-11-27): 1 = 선생님이 보는 자료(수업 계획 등). 자료실 찾기에서 따로 거른다
ALTER TABLE materials ADD COLUMN for_t INTEGER NOT NULL DEFAULT 0;
