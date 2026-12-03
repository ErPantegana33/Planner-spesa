#!/usr/bin/env python3
"""Genera icon.png (180) e icon-512.png da src/assets/icon.svg (serve Playwright)."""
import os
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
svg=open(R+'/src/assets/icon.svg',encoding='utf-8').read()
with sync_playwright() as p:
    b=p.chromium.launch()
    for size,name in ((180,'icon.png'),(512,'icon-512.png')):
        pg=b.new_page(viewport={'width':size,'height':size})
        pg.set_content('<body style="margin:0">'+svg.replace('<svg ','<svg width="%d" height="%d" '%(size,size),1)+'</body>')
        pg.screenshot(path=R+'/'+name)
    b.close()
