import json,hashlib,zipfile,base64
from pathlib import Path
state=json.loads(Path('teams.json').read_text())
out=Path('../../public/kickdraw')
out.mkdir(exist_ok=True)
teams=state['teams']
badges=[t.pop('image') for t in teams]
for i,t in enumerate(teams,1):
 assert i==t['id'] and t['tier'] in 'SABC'
 assert base64.b64decode(badges[i-1],validate=True)[8:12]==b'WEBP'
 for field in ('name','efootballName','leagueOrConfed','competition'):
  assert not set('<>"').intersection(t.get(field,''))
def season(y):return f'{y}/{(y+1)%100:02}'
stamp=max(state['updated'].values())
details='<details style="margin:12px 0"><summary style="cursor:pointer;color:#d4ff00">Status data per kompetisi</summary>'
for name in dict.fromkeys(list(state['seasons'])+[t['leagueOrConfed'] for t in teams if t['category']=='club' and not t.get('retired')]):
 info='Katalog bawaan'
 if name in state['updated']:
  info=season(state['seasons'][name])+' · '+('ESPN' if state['sources'][name]=='espn' else 'API-Football')+' · '+state['updated'][name]
 details+='<p>'+name+'<br>'+info+'</p>'
details+='</details>'
html=Path('template.html').read_text().replace('SEASON_DETAILS',details).replace('SEASON_HERE',season(state['seasons']['UCL'])).replace('DATA_STAMP','Pembaruan terakhir · '+stamp+' UTC').replace('IMAGES_HERE',json.dumps(badges)).replace('TEAMS_HERE',json.dumps(teams).replace('<',r'\u003c'))
(out/'index.html').write_text(html)
(out/'teams.json').write_text(json.dumps(dict(state,teams=teams),ensure_ascii=False))
with zipfile.ZipFile(out/'KickDraw-Offline.zip','w',zipfile.ZIP_DEFLATED) as z:z.writestr('KickDraw.html',html)
(out/'sw.js').write_text(Path('sw.js').read_text().replace('VERSION',hashlib.sha256(html.encode()).hexdigest()[:16]))
print(sum(not t.get('retired') for t in teams),'active teams')
