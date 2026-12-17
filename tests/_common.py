"""测试公用：仓库路径、三维库的本地替代、Chromium 启动参数。"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
GAME_URL = (ROOT / 'index.html').as_uri()
THREE_DIR = ROOT / 'node_modules' / 'three'
LOCAL_LIBS = {
    'three.min.js': THREE_DIR / 'build' / 'three.min.js',
    'OrbitControls.js': THREE_DIR / 'examples' / 'js' / 'controls' / 'OrbitControls.js',
}
# 无显卡环境下用软件渲染跑 WebGL
GL_ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
SAVE_KEY = 'emperor-sim-cn-v2'


async def serve_three_locally(route):
    """把 three.js 的 CDN 请求改由 node_modules 中的本地文件响应；其余外部请求一律中止。"""
    name = route.request.url.split('/')[-1]
    path = LOCAL_LIBS.get(name)
    if path and path.exists():
        await route.fulfill(path=str(path), content_type='application/javascript')
    else:
        await route.abort()
