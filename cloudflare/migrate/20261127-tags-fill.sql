-- 2026-11-27 휴먼쌤 "기존에 올린 자료들을 새로운 형식에 맞게 임의로 분류를 해야 될 것 같아" → 창이 정한 첫 분류(몇 번 돌려도 그대로).
-- ① 상황 = 대주제(묶음) 10 아래 소주제(장면). 옛 대주제 만남 · 음식 · 쇼핑 · 교통 · 생활 · 기초 · 일상을 새 이름으로.
-- ② 옛 '배울 것' 소주제(자음·모음 · 낱말 · 문법 · 읽기 · 말하기 · 한자)와 '수업 계획'은 상황이 아니므로 자료의 배울 것 · 교사용으로 옮기고 소주제에서 뺀다.
-- ③ 배울 것이 빈 자료만 채운다(관리자가 고친 뒤 다시 돌려도 덮지 않게).

-- ① 상황 묶음과 차례
UPDATE topics SET grp = '인사·소개', ord = 10 WHERE topic = '처음 만남';
UPDATE topics SET grp = '집·가족', ord = 20 WHERE topic = '하나네 집';
UPDATE topics SET grp = '음식·주문', ord = 30 WHERE topic = '카페';
UPDATE topics SET grp = '음식·주문', ord = 40 WHERE topic = '식당';
UPDATE topics SET grp = '음식·주문', ord = 50 WHERE topic = '분식집';
UPDATE topics SET grp = '가게·쇼핑', ord = 60 WHERE topic = '편의점';
UPDATE topics SET grp = '가게·쇼핑', ord = 70 WHERE topic = '시장';
UPDATE topics SET grp = '가게·쇼핑', ord = 80 WHERE topic = '옷가게';
UPDATE topics SET grp = '가게·쇼핑', ord = 90 WHERE topic = '장보기';
UPDATE topics SET grp = '길·교통', ord = 100 WHERE topic = '길 묻기';
UPDATE topics SET grp = '길·교통', ord = 110 WHERE topic = '지하철';
UPDATE topics SET grp = '길·교통', ord = 120 WHERE topic = '택시';
UPDATE topics SET grp = '몸·건강', ord = 130 WHERE topic = '약국';
UPDATE topics SET grp = '여행·숙소', ord = 140 WHERE topic = '호텔';
UPDATE topics SET grp = '여행·숙소', ord = 150 WHERE topic = '여행';
UPDATE topics SET grp = '학교·교실', ord = 160 WHERE topic = '교실 규칙';
UPDATE topics SET grp = '약속·초대', ord = 170 WHERE topic = '초대';
UPDATE topics SET grp = '때·수·색깔', ord = 180 WHERE topic = '시간';
UPDATE topics SET grp = '때·수·색깔', ord = 190 WHERE topic = '색깔';
INSERT INTO settings (key, value) VALUES ('group_fr', '{"인사·소개":"Saluer · se présenter","집·가족":"Maison · famille","음식·주문":"Manger · commander","가게·쇼핑":"Magasins · achats","길·교통":"Se déplacer","몸·건강":"Corps · santé","여행·숙소":"Voyage · hôtel","학교·교실":"École · classe","약속·초대":"Rendez-vous · invitation","때·수·색깔":"Heure · nombres · couleurs"}')
  ON CONFLICT (key) DO UPDATE SET value = excluded.value;

-- ② 옛 '배울 것' 소주제의 자료: 배울 것으로 옮기고 상황은 비움
UPDATE materials SET skills = ',한글,' WHERE topic = '자음·모음' AND skills = '';
UPDATE materials SET skills = ',낱말,' WHERE topic = '낱말' AND skills = '';
UPDATE materials SET skills = ',문법,' WHERE topic = '문법' AND skills = '';
UPDATE materials SET skills = ',읽기,' WHERE topic = '읽기' AND skills = '';
UPDATE materials SET skills = ',말하기,' WHERE topic = '말하기' AND skills = '';
UPDATE materials SET skills = ',한자,', kw = '사자성어 숫자' WHERE topic = '한자' AND skills = '';
UPDATE materials SET skills = ',낱말,말하기,', for_t = 1 WHERE topic = '수업 계획' AND skills = '';
UPDATE materials SET topic = '', grp = '' WHERE topic IN ('자음·모음', '낱말', '문법', '읽기', '말하기', '한자', '수업 계획');
DELETE FROM topics WHERE topic IN ('자음·모음', '낱말', '문법', '읽기', '말하기', '한자', '수업 계획');

-- 하나씩 본 것(제목으로)
UPDATE materials SET skills = ',문법,낱말,', kw = '이것 그것 저것 이 그 저' WHERE title = '이/그/저' AND skills = '';
UPDATE materials SET skills = ',문화,듣기,', topic = '', grp = '', kw = '홍보 한글학교 소개' WHERE title LIKE '액상프로방스 한글학교 홍보영상%' AND skills = '';
UPDATE materials SET skills = ',읽기,쓰기,말하기,', kw = '세종학당 실용한국어' WHERE title LIKE '세종학당 실용한국어%' AND skills = '';
UPDATE materials SET kw = '왜 이유 까닭' WHERE title = '왜' AND kw = '';
UPDATE materials SET skills = ',낱말,' WHERE title = '시간 읽기' AND skills = '';
UPDATE materials SET skills = ',낱말,' WHERE title = '색깔' AND skills = '';
UPDATE materials SET skills = ',낱말,쓰기,' WHERE title = '장보기 목록' AND skills = '';

-- ③ 남은 상황 자료: 자료 꼴에 따라
UPDATE materials SET skills = ',듣기,말하기,' WHERE skills = '' AND type = '영상';
UPDATE materials SET skills = ',말하기,낱말,' WHERE skills = '' AND type = '앱';
UPDATE materials SET skills = ',읽기,쓰기,' WHERE skills = '' AND type = '활동지';
UPDATE materials SET skills = ',낱말,읽기,' WHERE skills = '' AND type = '퀴즈';
UPDATE materials SET skills = ',말하기,' WHERE skills = '';

-- 자료의 대주제 칸을 소주제에 맞춤
UPDATE materials SET grp = COALESCE((SELECT grp FROM topics WHERE topics.topic = materials.topic), '') WHERE topic <> '';
