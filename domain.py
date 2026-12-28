from pathlib import Path
from urllib.parse import urlsplit
import sys,re
root=Path(__file__).resolve().parent
base=sys.argv[1].rstrip('/')
u=urlsplit(base)
if u.scheme!='https' or not u.hostname or u.netloc!=u.hostname or not re.fullmatch(r'[a-z0-9.-]+',u.hostname) or u.path or u.query or u.fragment:raise SystemExit('Use your HTTPS domain without a path')
urls=[]
for f in sorted(root.glob('*.html')):
 url=base+'/'+('' if f.name=='index.html' else f.name)
 urls.append(url)
 html=re.sub('<link rel="canonical"[^>]*>','',f.read_text())
 f.write_text(html.replace('</head>',f'<link rel="canonical" href="{url}"></head>'))
(root/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
(root/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+url+'</loc></url>' for url in urls)+'</urlset>')
