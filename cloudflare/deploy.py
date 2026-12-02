# 한글원샷 새 판 올리기·미리 보기(2026-10-30, 10-31 시험/공개 나눔). 저장소 화면 파일을 cloudflare/public/에 모으고 wrangler를 부른다.
#   python -X utf8 cloudflare/deploy.py build                  public/만 채움
#   python -X utf8 cloudflare/deploy.py dev [--port 8788]      내 컴퓨터에서 미리 보기(가짜 D1·KV, 가입 코드 TEST)
#   python -X utf8 cloudflare/deploy.py deploy                 시험 주소(wrangler.toml — 시험 전용 D1 hangeul-oneshot-test·KV). 검색 수집 막음(_headers)
#   python -X utf8 cloudflare/deploy.py deploy --prod          공개판(wrangler.prod.toml — 실제 D1 hangeul-oneshot·KV). 휴먼쌤 "올려" 뒤에만
#   python -X utf8 cloudflare/deploy.py migrate [--prod]       D1 표 고치기(migrate/2026…sql 차례대로, 이미 된 'add'는 넘어감). 공개판은 서버를 올리기 전에
# 공개판은 임시 폴더에 wrangler.prod.toml을 wrangler.toml로 두고 functions·server·public과 함께 올린다(--project humanssaem-hangeul-oneshot도 같은 뜻).
# wrangler: 환경 변수 WRANGLER_JS(wrangler.js 경로, NODE가 있으면 그 node로) → 위쪽 폴더 어딘가의 tools/cf-wrangler(포터블, 로그인 정보 config/ 포함) → npx wrangler.
# 비밀 CODE_PEPPER는 미리 보기에서는 .dev.vars(저장소에 안 올림), 두 Pages 프로젝트에는 `wrangler pages secret`(모두 같은 값).
# AI 도우미(2026-11-05): 서버가 @anthropic-ai/sdk를 쓴다. 새로 받은 저장소에서는 cloudflare/에서 `npm ci` 한 번. 비밀 ANTHROPIC_API_KEY가 없는 프로젝트에서는 AI 입구가 보이지 않는다.
import glob, os, re, shutil, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PUB = os.path.join(HERE, 'public')
SITE = ['index.html', 'config.js', 'sample-data.js', 'manifest.json', 'sw.js', 'icons', 'vendor', 'privacy.html', 'terms.html', '.well-known', 'robots.txt', 'hana', 'play', 'nori']   # nori = 한국 전통놀이(2026-12-02)
PROD_PROJECT = 'humanssaem-hangeul-oneshot'
TEST_HEADERS = '/*\n  X-Robots-Tag: noindex\n'


def portable():
    d = HERE
    while os.path.dirname(d) != d:
        d = os.path.dirname(d)
        js = os.path.join(d, 'tools', 'cf-wrangler', 'node_modules', 'wrangler', 'bin', 'wrangler.js')
        if os.path.exists(js):
            node = os.path.join(d, 'tools', 'node', 'node.exe' if os.name == 'nt' else 'node')
            os.environ.setdefault('XDG_CONFIG_HOME', os.path.join(d, 'tools', 'cf-wrangler', 'config'))
            os.environ.setdefault('WRANGLER_SEND_METRICS', 'false')
            return [node if os.path.exists(node) else 'node', js]
    return None


def wrangler(*args, cwd=HERE):
    js = os.environ.get('WRANGLER_JS')
    cmd = [os.environ.get('NODE', 'node'), js] if js else (portable() or ['npx', 'wrangler'])
    print('>', 'wrangler', *args, flush=True)
    return subprocess.call(cmd + list(args), cwd=cwd)


def conf(prod):
    return os.path.join(HERE, 'wrangler.prod.toml' if prod else 'wrangler.toml')


def db_name(prod):
    m = re.search(r'(?m)^database_name\s*=\s*"([^"]+)"', open(conf(prod), encoding='utf-8').read())
    return m.group(1)


def build():
    if os.path.isdir(PUB):
        shutil.rmtree(PUB)
    os.makedirs(PUB)
    for name in SITE:
        src = os.path.join(ROOT, name)
        (shutil.copytree if os.path.isdir(src) else shutil.copy2)(src, os.path.join(PUB, name))
    print('public/ 채움:', ', '.join(SITE))


def need_sdk():
    if not os.path.isdir(os.path.join(HERE, 'node_modules', '@anthropic-ai', 'sdk')):
        sys.exit('AI SDK가 없어요: cloudflare 폴더에서 npm ci 를 한 번 실행해 주세요')


def deploy_prod(args):
    tmp = tempfile.mkdtemp(prefix='oneshot-deploy-')
    try:
        for d in ('functions', 'server', 'public', 'node_modules'):   # node_modules: 서버를 묶을 때 SDK를 찾는 곳
            shutil.copytree(os.path.join(HERE, d), os.path.join(tmp, d))
        shutil.copy2(conf(True), os.path.join(tmp, 'wrangler.toml'))
        print('공개판(%s)에 올림 — 임시 폴더' % PROD_PROJECT, flush=True)
        return wrangler(*args, cwd=tmp)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def migrate(prod, local=False):
    # 'add'(칸 더하기)는 이미 있으면 실패해도 된다. 나머지는 몇 번 돌려도 그대로인 SQL만 둔다
    db, where = db_name(prod), ('--local' if local else '--remote')
    cwd = HERE if local else tempfile.mkdtemp(prefix='oneshot-migrate-')
    try:
        for f in sorted(glob.glob(os.path.join(HERE, 'migrate', '2*.sql'))):
            rc = wrangler('d1', 'execute', db, where, '--file', f, '-y', cwd=cwd)
            if rc and '-add' not in os.path.basename(f):
                return rc
            if rc:
                print('  (이미 된 칸 더하기 — 넘어감)', flush=True)
        return 0
    finally:
        if cwd != HERE:
            shutil.rmtree(cwd, ignore_errors=True)


def opt(name, default=None):
    a = sys.argv
    return a[a.index(name) + 1] if name in a and a.index(name) + 1 < len(a) else default


def main():
    what = sys.argv[1] if len(sys.argv) > 1 else ''
    prod = '--prod' in sys.argv or opt('--project') == PROD_PROJECT
    if what == 'build':
        build()
    elif what == 'dev':
        need_sdk()
        build()
        if not os.path.exists(os.path.join(HERE, '.dev.vars')):
            sys.exit('.dev.vars가 없어요: CODE_PEPPER=<아무 긴 글자> 한 줄을 넣어 주세요')
        db = db_name(False)
        if wrangler('d1', 'execute', db, '--local', '--file', 'schema.sql') or wrangler('d1', 'execute', db, '--local', '--file', os.path.join('test', 'seed-local.sql')):
            sys.exit(1)
        if migrate(False, local=True):
            sys.exit(1)
        sys.exit(wrangler('pages', 'dev', 'public', '--port', opt('--port', '8788'), '--ip', '127.0.0.1'))
    elif what == 'deploy':
        need_sdk()
        build()
        args = ['pages', 'deploy', 'public', '--branch', 'main', '--commit-dirty=true']
        if opt('--project') and opt('--project') not in (PROD_PROJECT, 'humanssaem-hangeul-oneshot-v2'):
            sys.exit('모르는 프로젝트: ' + opt('--project'))
        if not prod:
            # 시험 주소만 검색 수집을 막는다. build()가 public/을 비우므로 공개판에는 섞이지 않는다. _headers는 Functions(/api·/f/·/go/) 응답에는 붙지 않는다
            with open(os.path.join(PUB, '_headers'), 'w', encoding='utf-8', newline='\n') as f:
                f.write(TEST_HEADERS)
        sys.exit(deploy_prod(args) if prod else wrangler(*args))
    elif what == 'migrate':
        sys.exit(migrate(prod, local='--local' in sys.argv))
    else:
        sys.exit(__doc__ or '사용법은 파일 맨 위 주석')


if __name__ == '__main__':
    main()
