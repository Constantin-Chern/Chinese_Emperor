"""模拟 jsDelivr 与 Google Fonts 无响应（如国内网络）：开局按钮必须立即可用。"""
import asyncio, sys, time
from playwright.async_api import async_playwright
from _common import GAME_URL


async def hang(route):
    await asyncio.sleep(60)


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        for host in ('https://cdn.jsdelivr.net/**', 'https://fastly.jsdelivr.net/**', 'https://fonts.googleapis.com/**',
                     'https://registry.npmmirror.com/**', 'https://unpkg.com/**'):
            await page.route(host, hang)
        t0 = time.time()
        await page.goto(GAME_URL, wait_until='domcontentloaded')
        await page.click('#sf button[type=submit]', timeout=5000)
        started = await page.evaluate("document.getElementById('start').hidden")
        elapsed = time.time() - t0
        await browser.close()
    print(f'开局：{"成功" if started else "失败"}，用时 {elapsed:.1f} 秒；脚本错误：{errors or "无"}')
    sys.exit(0 if started and elapsed < 5 and not errors else 1)

asyncio.run(main())
