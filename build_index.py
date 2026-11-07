import re
import os
d=os.path.join(os.path.dirname(os.path.abspath(__file__)),'cuaderno')+'/'
s=open(d+'index.html',encoding='utf-8').read()
i=s.rindex('<script>\n/* ======================= pruebas')
s=s[:i]+'<script>\n'+open(d+'main.js',encoding='utf-8').read()+'</script>\n'
open(d+'index.html','w',encoding='utf-8',newline='\n').write(s)
