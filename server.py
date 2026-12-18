"""Optional WSGI order service. Use a private persistent database outside the web root."""
import json, os, re, secrets, sqlite3, sys
from pathlib import Path
from contextlib import closing
from wsgiref.simple_server import make_server
import mimetypes

ROOT=Path(__file__).resolve().parent
DB=Path(os.getenv('ELECTROMART_DB',str(Path.home()/'.electromart'/'orders.sqlite3'))).resolve()
if ROOT in DB.parents: raise RuntimeError('Use a private database outside the website folder.')
DB.parent.mkdir(mode=0o700,parents=True,exist_ok=True)
products=json.loads((ROOT/'script.js').read_text(encoding='utf8').split('const products = ')[1].split(';')[0])
def connect():
    db=sqlite3.connect(DB,timeout=10)
    db.execute('CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, token TEXT UNIQUE, created TEXT DEFAULT CURRENT_TIMESTAMP, details TEXT)')
    return db

def store(payload,token):
    if not re.fullmatch('[a-f0-9]{32}',token): raise ValueError()
    c=payload['customer']
    limits={'name':(2,80),'address':(5,160),'city':(2,60),'region':(2,60),'notes':(0,250),'phone':(11,13),'email':(3,120),'postcode':(5,5)}
    if set(c)!=set(limits):raise ValueError()
    for k,(lo,hi) in limits.items():
        if not isinstance(c[k],str) or not lo<=len(c[k].strip())<=hi or len(c[k])>hi:raise ValueError()
    if not re.fullmatch(r'(0|\+92)3[0-9]{9}',c['phone']) or not re.fullmatch('[0-9]{5}',c['postcode']) or not re.fullmatch(r'[^@\s]+@[^@\s]+',c['email']):raise ValueError()
    total=payload['delivery']
    if type(total)!=int or total not in (0,350) or not payload['items']:raise ValueError()
    lines={}
    for i,n in payload['items'].items():
        if i not in map(str,range(len(products))) or type(n)!=int or not 1<=n<=99:raise ValueError()
        name,_,_,price,*_=products[int(i)]
        total+=n*price
        lines[name]=[n,price]
    if total!=payload['total']:raise ValueError()
    details=json.dumps(dict(customer=c,lines=lines,delivery=payload['delivery'],total=total),sort_keys=True)
    with closing(connect()) as db, db:
        db.execute('INSERT OR IGNORE INTO orders(id,token,details) VALUES (?,?,?)',('EM-'+secrets.token_hex(6).upper(),token,details))
        ref,existing=db.execute('SELECT id,details FROM orders WHERE token=?',(token,)).fetchone()
        if existing!=details:raise ValueError()
    return ref

def application(env,start):
    path=env['PATH_INFO'].lstrip('/') or 'index.html'
    method=env['REQUEST_METHOD']
    def respond(status,body,mime='application/json'):
        start(status,[('Content-Type',mime),('Cache-Control','no-store'),('X-Content-Type-Options','nosniff')])
        return [body]
    if path=='api/status' and method=='GET':
        return respond('200 OK',b'{"accepting":true}')
    if path=='api/orders' and method=='POST':
        try:
            length=int(env.get('CONTENT_LENGTH') or 0)
            if env.get('CONTENT_TYPE')!='application/json' or not 0<length<=16384:raise ValueError()
            data=json.loads(env['wsgi.input'].read(length))
            ref=store(data,env.get('HTTP_IDEMPOTENCY_KEY',''))
            return respond('200 OK',json.dumps({'id':ref}).encode())
        except (ValueError,TypeError,KeyError,AttributeError,RecursionError):
            return respond('400 Bad Request',b'{}')
    if method=='GET' and re.fullmatch(r'(index|orders|about|faqs|form)\.html|styles\.css|script\.js|images/[a-z0-9-]+\.webp',path) and (ROOT/path).is_file():
        body=(ROOT/path).read_bytes()
        if path=='script.js':body=body.replace(b'const api="";',b'const api="./api/";')
        return respond('200 OK',body,mimetypes.guess_type(path)[0] or 'application/octet-stream')
    return respond('404 Not Found',b'{}')

if __name__=='__main__':
    if '--orders' in sys.argv:
        with closing(connect()) as db:
            for ref,date,details in db.execute('SELECT id,created,details FROM orders ORDER BY created DESC'):
                print(ref,date,details)
    else:
        print('Open http://127.0.0.1:8080')
        make_server('127.0.0.1',8080,application).serve_forever()
