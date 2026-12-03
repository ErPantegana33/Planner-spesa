#!/usr/bin/env python3
"""Costruisce index.html (online, per GitHub Pages) e spesa-dieta.html (offline/anteprima)
dai sorgenti in src/.  Uso:  python3 build.py [cartella_extra]"""
import os,re,sys,glob,json
R=os.path.dirname(os.path.abspath(__file__));S=R+'/src'
def rd(p):return open(p,encoding='utf-8').read()
def cond(text,variant,html=False):
    # blocchi //#if online|offline ... //#endif  (JS)  e <!--#if x-->...<!--#endif--> (HTML)
    text=re.sub(r'<!--#if (\w+)-->(.*?)<!--#endif-->',lambda m:m.group(2) if m.group(1)==variant else '',text,flags=re.S)
    text=re.sub(r'//#if (\w+)\n(.*?)//#endif\n',lambda m:m.group(2) if m.group(1)==variant else '',text,flags=re.S)
    return text
def data_js():
    out=[]
    for f in sorted(glob.glob(S+'/data/*.json')):
        out.append('var DATA_'+os.path.basename(f)[:-5].upper().replace('-','_')+'='+json.dumps(json.load(open(f,encoding='utf-8')),ensure_ascii=False,separators=(',',':'))+';')
    return '\n'.join(out)+('\n' if out else '')
def build(variant):
    version=rd(S+'/version.txt').strip()
    css=''.join(rd(f) for f in sorted(glob.glob(S+'/css/*.css')))
    js=data_js()+''.join(rd(f) for f in sorted(glob.glob(S+'/js/*.js')))
    t=rd(S+'/index.html')
    t=t.replace('/*@CSS@*/\n',css).replace('/*@JS@*/\n',cond(js,variant)).replace('{{VERSION}}',version).replace('{{LOGO}}',rd(S+'/assets/logo.svg').strip())
    return cond(t,variant)
if __name__=='__main__':
    open(R+'/index.html','w',encoding='utf-8').write(build('online'))
    off=build('offline')
    os.makedirs(R+'/build',exist_ok=True);open(R+'/build/spesa-dieta.html','w',encoding='utf-8').write(off)
    for extra in sys.argv[1:]:
        open(extra+'/index.html','w',encoding='utf-8').write(build('online'))
        open(extra+'/spesa-dieta.html','w',encoding='utf-8').write(off)
    print('ok',rd(S+'/version.txt').strip())
