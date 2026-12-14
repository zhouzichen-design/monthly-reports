# monthly-reports

巴拉巴拉 AI 创意设计团队 2026 年月度汇报档案。

在线地址：https://zhouzichen-design.github.io/monthly-reports/

根目录的 `index.html` 是归档首页。每期在独立目录中保留页面及资源，例如 `2026-11/`。3–4 月合刊位于 `2026-03-04/`。

发布新一期时，加入本期目录，更新首页的全部本期入口，以及本期与上一期页面的 `report-nav` 链接。归档与期刊之间使用以 `/monthly-reports/` 开头的站内链接。

## 月报网页字体

新增期刊或更改正文后，先沿用上一期的字体栈和共享样式链接。使用安装了 fonttools 的 Python 运行 `python3 _tools/report_fonts.py ~/Library/Fonts`，再提交更新后的 WOFF 子集、共享样式与页面版本号。原始字体不入库。发布前禁用浏览器本地字体和缓存，核对桌面与手机的实际渲染，并检查脚本列出的缺字。
