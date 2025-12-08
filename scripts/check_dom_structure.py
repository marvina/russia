import os
import re

PROJECT_ROOT = os.path.dirname(os.path.dirname(__file__))
SITE_DIR = PROJECT_ROOT

FILES = [
    'subpage.html',
    'syllabus.html',
    'news.html',
    'news-list.html',
    'lecture.html',
]

def check_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        html = f.read()

    ok = True
    problems = []

    # order check based on first occurrence positions
    patterns = [
        (r"<header[\s>]", 'header'),
        (r"<main[\s>]", 'main'),
        (r"<footer[\s>]", 'footer'),
    ]

    positions = []
    for regex, label in patterns:
        m = re.search(regex, html, re.IGNORECASE|re.DOTALL)
        if not m:
            ok = False
            problems.append(f'缺少：{label}')
            positions.append(None)
        else:
            positions.append(m.start())

    # check order header < main < footer
    if all(p is not None for p in positions):
        if not (positions[0] < positions[1] < positions[2]):
            ok = False
            problems.append('区块顺序不符合规范（应为 header→main→footer）')

    # Extract main content region and check required children inside
    main_match = re.search(r"<main[\s\S]*?</main>", html, re.IGNORECASE)
    if not main_match:
        ok = False
        problems.append('缺少：main')
    else:
        main_html = main_match.group(0)
        ptw = re.search(r"<div[^>]*class=\"[^\"]*page-title-wrapper[^\"]*\"", main_html, re.IGNORECASE)
        content = re.search(r"<div[^>]*class=\"[^\"]*content[^\"]*\"", main_html, re.IGNORECASE)
        if not ptw:
            ok = False
            problems.append('main 内缺少：page-title-wrapper')
        if not content:
            ok = False
            problems.append('main 内缺少：content')
        if ptw and content and not (ptw.start() < content.start()):
            ok = False
            problems.append('main 内顺序错误：应为 page-title-wrapper → content')

    # disallow section wrappers anywhere
    if re.search(r"<section[\s>]", html, re.IGNORECASE):
        ok = False
        problems.append('存在不允许的包装容器：<section>')

    return ok, problems

def main():
    report_lines = []
    for fname in FILES:
        path = os.path.join(SITE_DIR, fname)
        ok, problems = check_file(path)
        status = '合规' if ok else '不合规'
        report_lines.append(f'{fname}: {status}')
        if problems:
            for pr in problems:
                report_lines.append(f'  - {pr}')
    print('\n'.join(report_lines))

if __name__ == '__main__':
    main()
