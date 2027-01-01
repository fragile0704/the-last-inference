from pathlib import Path
import base64,json,zipfile
r=Path(__file__).parent
out=r.parent/'outputs'
out.mkdir(exist_ok=True)
if not (r/'scores.json').exists():
 with zipfile.ZipFile(r/'base3.zip') as archive:
  for f in ('scores.json','records.json'): (r/f).write_bytes(archive.read(f))
def read(f):return (r/f).read_text('utf8')
tracks=json.loads(read('audio/tracks.json'))
files=['audio','world','art','people','devices','guide','chronicle','workstation','handheld','schedule','days','chapters','scenes','social','stroll','moments','presence','touchstory','encounters','live','gesture','circle','voices64','handoff','thread','wire','bird','interludes','echoes','crossTalk','pulse','conversation','group','officeWeather','involved','prints','finder','afterimage','album','photoTalk','reunions','thenNow','waking','approach','game']
scripts='\n'.join(read(k+'.js') for k in files)
data=json.dumps(json.loads(read('records.json')),ensure_ascii=False)
base=read('shell').replace('</style>',read('group.css')+'</style>')+'\n<script>\nconst scores='+read('scores.json')+',data='+data+',tracks='+json.dumps(tracks,ensure_ascii=False)+';\n'
def html(inline):
 parts=[base]
 for i,item in enumerate(tracks):
  f=r/'audio'/item[0]
  if inline:parts.append('tracks['+str(i)+'].push("data:audio/'+('ogg' if f.suffix=='.ogg' else 'mpeg')+';base64,'+base64.b64encode(f.read_bytes()).decode()+'");\n')
  else:parts.append('tracks['+str(i)+'].push("audio/'+item[0]+'");\n')
 return ''.join(parts)+scripts+'\n</script>'
(out/'The Last Inference.html').write_bytes(html(True).encode())
(r.parent/'index.html').write_text(html(False).replace('].push("audio/', '].push("src/audio/'), encoding='utf-8')
if (out/'录音来源.md').exists():
 with zipfile.ZipFile(out/'Source.zip','w',zipfile.ZIP_DEFLATED) as z:
  for f in ['shell','group.css','scores.json','records.json','release.py']+[k+'.js' for k in files]+[str(k.relative_to(r)) for k in (r/'audio').glob('*')]:z.write(r/f,'src/'+f.replace(chr(92),'/'))
  for f in ['browser.py','浏览器启动.cmd']:
   if (out/f).exists():z.write(out/f,'outputs/'+f)
  for f in out.glob('*.md'):z.write(f,f.name)
  for f in ['accept','run.cjs','qa','analyse','smoke','more','motion','mix','endurance','usability','historyTest','historyMobile','historyExtras','dailyTest','spritesTest','officeMotion','emotionTest','emotionMobile','emotionExtras','walkTest','invitesTest','presenceTest','liveTest','choiceTest','circleTest','networkTest','sideTest','pulseTest','topicsTest','voicesTest','groupTest','weatherTest','joinTest','printTest','cameraTest','albumTest','albumStress','reunionTest','wakingTest','touchTest73','test.cjs']:
   if (r/f).exists():z.write(r/f,'tests/'+f)
  z.write(r/'update/references/index.json','references/index.json')
  z.write(next(r.glob('The-*/REFERENCES.md')),'references/REFERENCES.md')



