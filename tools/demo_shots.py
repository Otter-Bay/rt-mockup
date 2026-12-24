#!/usr/bin/env python3
"""Takes the pictures for the feature demos (js/demos.js) from the real app, for all four apps.
Run it again whenever a screen changes its look:  python3 tools/demo_shots.py   (needs playwright and opencv)
Writes images/demos/<app>/<feature>-<n>.webp and data/demos.json (where each tap goes)."""
import http.server, threading, os, json, cv2
from playwright.sync_api import sync_playwright
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s, *a): pass
class T(http.server.ThreadingHTTPServer):
    def handle_error(s, *a): pass
threading.Thread(target=T(("127.0.0.1", 8175), H).serve_forever, daemon=True).start()
W, HT = 390, 680
APPS = {"rrt": ("", "apgar", "What is static compliance?"), "sds": ("sds/", "staging", "What is a sleep spindle?"), "rpsgt": ("rpsgt/", "staging", "What is a sleep spindle?"), "cna": ("cna/", "positions", "Fowler's position")}
out = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox"])
    for app, (path, topic, ask) in APPS.items():
        os.makedirs(f"images/demos/{app}", exist_ok=True); out[app] = {}
        g = b.new_page(viewport={"width": W, "height": HT}, reduced_motion="reduce", device_scale_factor=2)
        g.add_init_script("try{localStorage.setItem('rtIntroSeen','1')}catch(e){}")
        g.goto(f"http://127.0.0.1:8175/{path}", wait_until="domcontentloaded"); g.wait_for_timeout(1500)
        g.evaluate("if(typeof S!=='undefined'){S.intro=false;render()}")
        g.add_style_tag(content=".coachtoast,.scrollhint,[class*=scrollhint],#scrollhint{display:none!important}")
        X = lambda js, *a: g.evaluate(js, *a)
        def spot(sel):
            return X("""s=>{let e=null;if(s.startsWith('~')){const r=new RegExp(s.slice(1));e=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&r.test(b.textContent.trim())).find(b=>{const q=b.getBoundingClientRect();return q.top>=0&&q.bottom<=innerHeight+30})}else e=[...document.querySelectorAll(s)].find(b=>b.offsetParent);
              if(!e)return null;const r=e.getBoundingClientRect(),X=v=>+(v/innerWidth*100).toFixed(1),Y=v=>+(v/innerHeight*100).toFixed(1),t=Math.max(0,r.top),b=Math.min(innerHeight,r.bottom);return[X(r.left),Y(t),X(r.width),Y(b-t)]}""", sel) if sel else None
        def shot(f, tap=None):
            g.wait_for_timeout(450); L = out[app].setdefault(f, []); n = len(L) + 1
            g.screenshot(path="/tmp/ds.png"); i = cv2.resize(cv2.imread("/tmp/ds.png"), (585, 1020), interpolation=cv2.INTER_AREA)
            cv2.imwrite(f"images/demos/{app}/{f}-{n}.webp", i, [cv2.IMWRITE_WEBP_QUALITY, 80]); t = spot(tap); L.append(t)
            if tap and not t: print("NO TAP", app, f, n, tap)
        def click(sel): X("""s=>{const r=s.startsWith('~')?new RegExp(s.slice(1)):null;const e=r?[...document.querySelectorAll('button')].find(b=>b.offsetParent&&r.test(b.textContent.trim())):document.querySelector(s);e&&e.click()}""", sel); g.wait_for_timeout(350)
        def page(js): X(js); g.wait_for_timeout(300)
        # where each feature lives: one picture of each place, with the box around each button
        def place(name, targets):
            g.wait_for_timeout(500); g.screenshot(path="/tmp/ds.png"); cv2.imwrite(f"images/demos/{app}/at-{name}.webp", cv2.resize(cv2.imread("/tmp/ds.png"), (585, 1020), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 80])
            for k, sel in targets.items():
                t = spot(sel)
                if t: out[app].setdefault("at", {})[f"{name}.{k}"] = t
                elif not (k == "head" and app in ("rrt", "cna")): print("NO PLACE", app, name, k)
        g.goto(f"http://127.0.0.1:8175/{path}?opening", wait_until="domcontentloaded"); g.wait_for_timeout(1500)   # Home as a brand-new student sees it
        X("(document.getElementById('opening')||{remove(){}}).remove();S.intro=false"); g.add_style_tag(content=".coachtoast,.scrollhint,[class*=scrollhint],#scrollhint{display:none!important}")
        page("S.page='home';render()"); page("[...document.querySelectorAll('button')].find(b=>/^Start practicing/.test(b.textContent.trim())).scrollIntoView({block:'center'})")
        place("home", {"keep": "~^Start practicing", "questions": ".bnav [data-v=quiz]", "progress": ".bnav [data-v=stats]", "ask": ".obtop .askbtn", "settings": ".obgear"})
        page("[...document.querySelectorAll('h2')].find(b=>/^Ways to/.test(b.textContent)).scrollIntoView({block:'start'})")
        place("ways", {"guides": ".binway", "exam": ".way[data-v=exam]", "head": ".h3way", "build": ".way[data-v=build]"})
        g.goto(f"http://127.0.0.1:8175/{path}", wait_until="domcontentloaded"); g.wait_for_timeout(1500); g.add_style_tag(content=".coachtoast,.scrollhint,[class*=scrollhint],#scrollhint{display:none!important}")
        page("S.intro=false;S.mode='study';S.begun=true;S.set=QS.slice(0,20).map((q,i)=>i);S.page='quiz';S.results=false;S.qi=0;newRun();render()")
        place("question", {"flash": "~^Flashcard$", "ask": ".appbar .askbtn", "chart": ".appbar [data-act=stats]"})
        page("S.page='bin';PAGE_ACTIONS.binseed({dataset:{}});PAGE_ACTIONS.binhome({dataset:{}});render()")
        place("list", {"all": ".sglink.big", "guide": ".sglink:not(.big)", "jingle": "~^Jingle$", "game": "~^Game$", "flash": "~^Flashcard$"})
        # questions
        page("S.mode='study';S.begun=true;S.set=QS.slice(0,20).map((q,i)=>i);S.page='quiz';S.results=false;S.qi=0;newRun();render()")
        ans = X("QS[S.set[0]].ans"); wrong = "ABCD".replace(ans, "")[0]
        shot("practice", f"~^{ans}$"); click(f"~^{ans}$"); shot("practice", "~Final"); click("~Final"); g.wait_for_timeout(900); shot("practice")
        # flashcards
        page("S.mode='flash';newRun();render()"); shot("flash", "~Show answer"); click("~Show answer"); g.wait_for_timeout(700); X("[...document.querySelectorAll('button')].find(b=>/^Got it$/.test(b.textContent.trim())).scrollIntoView({block:'center'})"); shot("flash", "~^Got it$")
        # exam
        page("S.mode='exam';newRun();S.toTop=true;render()"); shot("exam"); page("S.run.forEach((r,i)=>{r.sel=i%10==9?'ABCD'.replace(QS[S.set[i]].ans,'')[0]:QS[S.set[i]].ans;r.done=true});S.results=true;S.finishedMs=1475000;render()"); g.evaluate("document.querySelector('#exbox,.exbox')?.remove()"); shot("exam")
        page("S.results=false;S.mode='study';newRun();S.page='home';render()")
        # guides
        page("document.querySelector('.binway').scrollIntoView({block:'center'})"); shot("guides", ".binway")
        page("S.page='guides';render()"); shot("guides", f"[data-k={topic}],.sgrow,.sgitem")
        page(f"PAGE_ACTIONS.binhome({{dataset:{{}}}});OB_GUIDES.open?OB_GUIDES.open('{topic}'):0;render()"); shot("guides")
        # games
        page(f"PAGE_ACTIONS.binstyle({{dataset:{{k:'{topic}',s:'game'}}}});S.page='bin';render()"); shot("games", ".ggame[data-g=boss],.ggame"); click(".ggame[data-g=boss]"); click("~^Skip$")
        page("(()=>{const G=OB_BIN.state().G;G.score=40;G.streak=4;G.hp=60;render()})()"); shot("games")
        # jingles
        page(f"PAGE_ACTIONS.binstyle({{dataset:{{k:'{topic}',s:'jingle'}}}});render()"); shot("jingles", ".jstylegrid button:nth-child(2)")
        page("(document.querySelector('.obscroll')||document.scrollingElement).scrollTop=99999"); shot("jingles", ".jplay")
        g.goto(f"http://127.0.0.1:8175/{path}", wait_until="domcontentloaded"); g.wait_for_timeout(1500); g.add_style_tag(content=".coachtoast,.scrollhint,[class*=scrollhint],#scrollhint{display:none!important}")
        page("S.intro=false;S.page='ask';render()")
        # ask
        X("q=>{const t=document.querySelector('.ob textarea,.ob input[type=text],textarea');t.value=q;t.dispatchEvent(new Event('input',{bubbles:true}))}", ask); shot("ask", "~Find the answer"); click("~Find the answer"); g.wait_for_timeout(900); shot("ask")
        # progress
        page("S.page='stats';render()"); shot("progress", "~See your charts"); click("~See your charts"); g.wait_for_timeout(700); shot("progress")
        X("[...document.querySelectorAll('.fwseg button')].find(b=>/^Task/.test(b.textContent.trim())).click()"); g.wait_for_timeout(400)
        for _ in range(4): X("(()=>{const b=[...document.querySelectorAll('#fwbox button,.scrim button,.viewer button')].find(b=>/×$/.test(b.textContent.trim())&&b.textContent.trim().length>1);b&&b.click()})()"); g.wait_for_timeout(200)
        X("document.querySelector('.fwseg').scrollIntoView({block:'center'})"); X("(e=>{while(e=e.parentElement){if(e.scrollHeight>e.clientHeight+20&&/auto|scroll/.test(getComputedStyle(e).overflowY)){e.scrollTop+=230;break}}})(document.querySelector('.fwseg'))"); place("charts", {"tabs": ".fwseg"})
        g.close()
        if app in ("sds", "rpsgt"):   # the 3D head needs a graphics-capable browser
            h = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
            g = h.new_page(viewport={"width": W, "height": HT}, reduced_motion="reduce", device_scale_factor=2); g.goto(f"http://127.0.0.1:8175/head3d/index.html?app={app.upper()}", wait_until="domcontentloaded"); g.wait_for_function("window.T"); g.wait_for_timeout(1500)
            click("#mM"); [click("#forme") for _ in range(5)]; g.evaluate("T.look('Cz');T.fin()"); g.wait_for_timeout(2500); shot("head")
            [click("#forme") for _ in range(9)]; click("#mP"); g.evaluate("T.look('C4');T.fin()"); g.wait_for_timeout(2500); shot("head"); h.close()
        print(app, {k: len(v) for k, v in out[app].items()})
    b.close()
json.dump(out, open("data/demos.json", "w"), separators=(",", ":"))
