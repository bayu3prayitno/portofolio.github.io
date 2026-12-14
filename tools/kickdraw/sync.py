import os,sys,io,base64,json,unicodedata,re,datetime,concurrent.futures,urllib.request
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
from copy import deepcopy
now=datetime.datetime.now(datetime.timezone.utc)
year=now.year-int(now.month<7)
file=Path('teams.json')
state=json.loads(file.read_text())
teams=state['teams']
key=os.getenv('API_FOOTBALL_KEY','')
cups={'UCL':('uefa.champions',36),'UEL':('uefa.europa',36),'AFC Champions League Elite':('afc.champions',32 if year>=2026 else 24),'AFC Champions League 2':('afc.cup',32)}
leagues={'Premier League':('eng.1',20,39),'La Liga':('esp.1',20,140),'Serie A':('ita.1',20,135),'Bundesliga':('ger.1',18,78),'Ligue 1':('fra.1',18,61),'Eredivisie':('ned.1',18,88),'Portugal':('por.1',18,94),'Skotlandia':('sco.1',12,179),'Turki':('tur.1',18,203),'Liga 1 Indonesia':('idn.1',18,274),'Arab Saudi':('sau.1',18,307)}
aliases={'Brighton & Hove Albion':'Brighton','AFC Bournemouth':'Bournemouth','TSG Hoffenheim':'Hoffenheim','FC Augsburg':'Augsburg','FC Cologne':'Köln','Hamburg SV':'Hamburg','1. FC Union Berlin':'Union Berlin','Borussia Mönchengladbach':'Mönchengladbach','AJ Auxerre':'Auxerre','Le Havre AC':'Le Havre','Stade Rennais':'Rennes','FC Groningen':'Groningen','FC Twente':'Twente','Vitória de Guimaraes':'Vitória Guimarães','Besiktas':'Besiktas','Al Taawoun':'Al Taawoun','Al Qadsiah':'Al Qadsiah'}
def norm(s):return re.sub('[^a-z0-9]','',unicodedata.normalize('NFKD',s.lower()))
def get(url,auth=False):
 req=urllib.request.Request(url,headers={'x-apisports-key':key} if auth else {})
 with urllib.request.urlopen(req,timeout=12) as r:return r.read(4000000)
def validate(rows,count):
 if len(rows)!=count or len({r[0] for r in rows})!=count:raise ValueError('incomplete')
 for k,n in rows:
  if not str(k).isdigit() or not n.strip() or len(n)>90 or any(c in n for c in '<>"\\\n\r'):raise ValueError('invalid')
 return rows
def standings(label):
 code,count,*api=(cups|leagues)[label]
 sources=[]
 if api and key and label in ('Liga 1 Indonesia','Arab Saudi'):sources.append('api')
 sources.append('espn')
 if api and key and 'api' not in sources:sources.append('api')
 for source in sources:
  try:
   if source=='api':
    obj=json.loads(get(f'https://v3.football.api-sports.io/teams?league={api[0]}&season={year}',True))
    if obj.get('errors'):raise ValueError()
    rows=[(int(x['team']['id']),x['team']['name']) for x in obj['response']]
   else:
    obj=json.loads(get(f'https://site.api.espn.com/apis/v2/sports/soccer/{code}/standings?season={year}'))
    groups=[a['standings'] for a in obj['children']]
    if not all(int(g['season'])==year for g in groups):raise ValueError()
    rows=[(str(e['team']['id']),e['team']['displayName']) for g in groups for e in g['entries']]
   return source,validate(rows,count)
  except Exception as e:print('Skip',label,source,type(e).__name__)
 return None
def match(source,k,n,label):
 name=aliases.get(n,n)
 t=next((x for x in teams if x.get(source)==k),None)
 if not t:
  t=next((x for x in teams if x['category']=='club' and norm(x['name'])==norm(name) and source not in x),None)
 if not t:
  group=label if label in leagues else ('Asia lainnya' if label.startswith('AFC') else 'Eropa lainnya')
  t=dict(id=len(teams)+1,name=name,efootballName=name,category='club',leagueOrConfed=group,tier='B' if label in ('UCL','UEL') else 'C',stars=4 if label in ('UCL','UEL') else 3.5,primaryColor='#369')
  teams.append(t)
 if t.get('origin')==source and t.get('providerName')==t['name']:
  if t['efootballName']==t['name']:t['efootballName']=name
  t['name']=name
 if 'origin' not in t:t['origin']=source
 if t['origin']==source:t['providerName']=name
 t[source]=k
 t['search']=n
 return t
def apply(label,result):
 source,rows=result
 field='competition' if label in cups else 'leagueOrConfed'
 for x in teams:
  if x.get(field)!=label:continue
  if field=='competition':del x[field]
  else:x['retired']=True
 ids=set()
 for k,n in rows:
  t=match(source,k,n,label)
  if t['id'] in ids:raise ValueError('duplicate')
  ids.add(t['id'])
  t.pop('retired',None)
  t[field]=label
 state['seasons'][label]=year
 state.setdefault('sources',{})[label]=source
 state.setdefault('updated',{})[label]=now.date().isoformat()
def badge(t):
 if t.get('retired'):return
 if t.get('image') and not t.get('placeholder') and t['id']%14!=now.date().toordinal()%14 and not os.getenv('REFRESH_ALL'):return
 urls=[]
 if 'flag' in t:urls.append('https://flagcdn.com/w160/'+t['flag']+'.png')
 if 'api' in t:urls.append(f"https://media.api-sports.io/football/teams/{t['api']}.png")
 if 'espn' in t:urls.append(f"https://a.espncdn.com/i/teamlogos/soccer/500/{t['espn']}.png")
 for url in urls:
  try:
   im=Image.open(io.BytesIO(get(url)))
   if min(im.size)<24 or max(im.size)>2000 or im.format not in ('PNG','WEBP','JPEG'):continue
   im=im.convert('RGBA');im.thumbnail((90,90))
   t.pop('placeholder',None)
   break
  except Exception:pass
 else:
  if 'image' in t:return
  im=Image.new('RGBA',(90,90));d=ImageDraw.Draw(im)
  d.polygon([(7,6),(83,6),(80,61),(45,87),(10,61)],fill='#234168',outline='#d4ff00',width=3)
  d.text((45,40),norm(t['name'])[:3].upper(),anchor='mm',font=ImageFont.load_default(size=23))
  t['placeholder']=True
 out=io.BytesIO();im.save(out,'WEBP',quality=80)
 t['image']=base64.b64encode(out.getvalue()).decode()
if __name__=='__main__':
 labels=list(leagues)+list(cups)
 with concurrent.futures.ThreadPoolExecutor(5 if not key else 1) as ex:results=dict(zip(labels,ex.map(standings,labels)))
 for label in labels:
  if not results[label]:continue
  if label in cups and not all(results[k] for k in cups):continue
  apply(label,results[label])
  print(label,results[label][0],len(results[label][1]))
 if not all(results[k] for k in cups):print('::warning::Keeping previous continental season')
 if not any(results[k] for k in leagues) and not all(results[k] for k in cups):sys.exit('No valid source. Snapshot retained.')
 with concurrent.futures.ThreadPoolExecutor(8) as ex:list(ex.map(badge,teams))
 assert all(i==t['id'] and t['image'] for i,t in enumerate(teams,1))
 assert len({t['name'] for t in teams if not t.get('retired')})==sum(not t.get('retired') for t in teams)
 for k in cups:
  if state['seasons'][k]==year:assert sum(t.get('competition')==k and not t.get('retired') for t in teams)==cups[k][1]
 Path('next.tmp').write_text(json.dumps(state,ensure_ascii=False,indent=1))
 Path('next.tmp').replace(file)
