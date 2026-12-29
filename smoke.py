from playwright.sync_api import sync_playwright
from pathlib import Path
import wave, array, sys
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 p=b.new_page(has_touch=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(sys.argv[1] if len(sys.argv)>1 else 'http://localhost:8111')
 p.set_default_timeout(4000)
 for w,h in [(1366,850),(820,1024),(390,844),(320,640),(844,390)]:
  p.set_viewport_size(dict(width=w,height=h))
  p.wait_for_timeout(100)
  print(w,p.evaluate('[document.body.scrollWidth,document.body.scrollHeight]'),errors)
  assert p.evaluate('document.body.scrollWidth<=innerWidth && [...document.querySelectorAll(".ring")].every(e=>e.offsetWidth===e.offsetHeight)')
  p.screenshot(path=f'/tmp/ui{w}.png',full_page=True)
 assert p.evaluate('new Set(factory.map(x=>String(x.values))).size')==32
 p.click('#rec')
 p.keyboard.down('a')
 p.wait_for_timeout(600)
 print(p.evaluate('[ctx.state,peak,notes.size]'),errors)
 assert p.evaluate('peak>0.01')
 p.keyboard.down('d')
 p.keyboard.up('d')
 assert p.evaluate('notes.size===1&&notes.get("KeyA").key===60')
 p.keyboard.up('a')
 with p.expect_download() as dl:p.click('#rec')
 with wave.open(str(dl.value.path())) as f:
  assert max(array.array('h',f.readframes(f.getnframes())))>500
 p.tap('.key:first-child')
 p.click('#mpe')
 assert p.evaluate('''() => {
 let send=(...data)=>receive({data})
 send(145,60,90);send(225,0,96);send(177,74,96);send(209,80)
 let n=[...notes.values()][0]
 return n.bend===24&&n.amp===80/127&&n.slide===.5
 }''')
 p.click('#panic')
 assert p.evaluate('!notes.size')
 p.click('#dice');p.click('#undo')
 assert p.evaluate('String(values)===String(factory[0].values)')
 p.click('#learn');p.locator('.dial').first.click()
 print(p.evaluate('() => {receive({data:[176,30,127]});return [learn,maps,values[0]]}'))
 assert p.evaluate('()=>values[0]===1')
 with p.expect_download() as dl:p.click('#exp')
 p.set_input_files('#file',dl.value.path())
 p.wait_for_function('patches.length===33')
 assert not errors,errors
 print('OK')
 p.set_viewport_size(dict(width=390,height=844))
 p.wait_for_timeout(200)
 session=p.context.new_cdp_session(p)
 def touch(kind,points):
  session.send('Input.dispatchTouchEvent',dict(type='touch'+kind,touchPoints=points))
 def point(selector,n):
  r=p.locator(selector).first.bounding_box()
  return dict(x=r['x']+r['width']*.45,y=r['y']+r['height']*.8,id=n,force=.72)
 k=point('.key',1)
 pad=point('#pad',2)
 touch('Start',[k])
 touch('Start',[k,pad])
 k['x']+=36
 k['y']-=20
 touch('Move',[k,pad])
 assert p.evaluate('''() => {
 let n=[...notes.values()][0]
 return n.amp>.7&&n.bend>.6&&n.slide>0&&values[0]<.5
 }''')
 touch('End',[])
 assert p.evaluate('notes.size===0')
 print('Multitouch OK')
