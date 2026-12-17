"""随机试玩回归测试：随机点击各界面、拨动滑块、颁布法令、结束回合，报告运行中的 JavaScript 错误。

用法：python tests/random_play.py [局数，默认 2]
需先执行 npm install（以本地 three.js 渲染三维场景）。
"""
import asyncio, sys
from playwright.async_api import async_playwright
from _common import GAME_URL, GL_ARGS, SAVE_KEY, serve_three_locally

JS_PLAY="""(n)=>{const pick=a=>a[Math.floor(Math.random()*a.length)];const clk=e=>e&&e.dispatchEvent(new MouseEvent('click',{bubbles:true}));
 for(let i=0;i<n;i++){const m=document.getElementById('modal');if(!m.hidden){const ch=[...m.querySelectorAll('[data-k=evc],[data-k=xiu]:not([disabled])')];if(ch.length)clk(pick(ch));const b=m.querySelector('[data-k=rep]:not([disabled]),[data-k=xiuend]');if(b){clk(b);continue}const nw=m.querySelector('[data-k=new]');if(nw)return 'over';continue}
  const tabs=[...document.querySelectorAll('[data-k=tab]')];clk(pick(tabs));
  const t=[...document.querySelectorAll('#mainv [data-k=place],#mainv [data-k=city],#mainv [data-k=mark],#mainv [data-k=scene],#mainv [data-k=ecity],#mainv .plq')];if(t.length)clk(pick(t));
  const bs=[...document.querySelectorAll('#sidev button[data-k]:not([disabled]),#mainv button.sb[data-k]:not([disabled])')].filter(b=>b.dataset.k!=='bcan'||Math.random()<0.1);if(bs.length)clk(pick(bs));
  const rg=[...document.querySelectorAll('input[data-k=bud],input[data-k=pay],input[data-k=alw],input[data-k=pmt],input[data-k=trt],input[data-k=bsw]')];if(rg.length&&Math.random()<0.3){const r=pick(rg);r.value=String(Math.round(Math.random()*15)*10);r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}))}{const pe=[...document.querySelectorAll('[data-k=pexp]')];if(pe.length&&Math.random()<0.2)clk(pick(pe))}{const ts=[...document.querySelectorAll('[data-k=tsel],[data-k=ifound]:not([disabled])')];if(ts.length&&Math.random()<0.3)clk(pick(ts))}{const mb=[...document.querySelectorAll('[data-k=mbuy],[data-k=msell]:not([disabled]),[data-k=mimp],[data-k=mexp]')];if(mb.length&&Math.random()<0.2)clk(pick(mb))}{const cb=[...document.querySelectorAll('[data-k=cofound],[data-k=coinj],[data-k=cobond],[data-k=copay]:not([disabled]),[data-k=cobk]:not([disabled]),[data-k=coliq],[data-k=cotreat]:not([disabled])')];if(cb.length&&Math.random()<0.15)clk(pick(cb))}{const lb=[...document.querySelectorAll('[data-k=law]:not([disabled])')];if(lb.length&&Math.random()<0.15)clk(pick(lb))}if(Math.random()<0.25)clk(document.querySelector('[data-k=endm]'))}return 'ok'}"""


async def main(runs):
    async with async_playwright() as p:
        browser = await p.chromium.launch(args=GL_ARGS)
        page = await browser.new_page(viewport={'width': 1300, 'height': 950})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        await page.route('https://**', serve_three_locally)
        await page.goto(GAME_URL)
        for run in range(runs):
            await page.evaluate("document.querySelector('#sf button[type=submit]').click()")
            for _ in range(60):
                result = await page.evaluate(JS_PLAY, 40)
                if result == 'over':
                    st = await page.evaluate(f"JSON.parse(localStorage.getItem('{SAVE_KEY}'))")
                    print(f'第 {run + 1} 局结束：{st["over"]["t"]}，在位第 {st["dy"]} 年')
                    await page.evaluate("document.querySelector('#modal [data-k=new]').click()")
                    break
                if errors:
                    break
            else:
                print(f'第 {run + 1} 局：达到操作上限，未亡国')
            if errors:
                break
        await browser.close()
    print('脚本错误：', errors[:5] or '无')
    sys.exit(1 if errors else 0)

asyncio.run(main(int(sys.argv[1]) if len(sys.argv) > 1 else 2))
