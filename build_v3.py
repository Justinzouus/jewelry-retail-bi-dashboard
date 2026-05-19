# -*- coding: utf-8 -*-
"""
Build script: 一级报表原型20250519-1.html → 一级报表原型20260519-3.html
11项修改，报表跳转仅展示超链接名称（不展示URL）
"""

import re

BASE = r"C:\Users\dr005108\Desktop\工作资料\26年5月\人店货客BI体系框架\一级报表原型20250519-1.html"
OUT  = r"C:\Users\dr005108\WorkBuddy\2026-05-13-task-2\一级报表原型20260519-3.html"

with open(BASE, "r", encoding="utf-8") as f:
    html = f.read()

# ============================================================
# Mod 0: Add CSS for report-jump-section
# ============================================================
css_report_jump = """
    .report-jump-section { background: #f6f9fe; border-radius: 16px; padding: 16px 20px; margin-top: 24px; border: 1px solid #e5edf5; }
    .report-jump-title { font-size: 14px; font-weight: 700; color: #1e3c72; margin-bottom: 10px; border-left: 3px solid #2b5f8a; padding-left: 10px; }
    .report-jump-list { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 8px 20px; }
    .report-jump-list li { font-size: 13px; color: #2c3f4f; }
    .report-jump-list li a { color: #2b5f8a; text-decoration: underline; font-weight: 500; }
    .report-jump-list li a:hover { color: #1e3c72; }
    .report-jump-category { font-size: 13px; font-weight: 700; color: #5f6f80; margin-top: 12px; margin-bottom: 6px; padding-left: 8px; }
"""

html = html.replace("@media (max-width: 1000px) { body { padding: 16px; } }", css_report_jump + "\n    @media (max-width: 1000px) { body { padding: 16px; } }")

# ============================================================
# Mod 0b: Add .kpi-sub bold for colored numbers (missing in base)
# ============================================================
html = html.replace(
    ".collapsed-row { display: none; }",
    ".collapsed-row { display: none; }\n        .kpi-sub .positive-number { font-weight: bold; }\n        .kpi-sub .negative-number { font-weight: bold; }"
)

# ============================================================
# Mod 0c: kpi-title font-weight 500→700
# ============================================================
html = html.replace(
    ".kpi-title { font-size: 12px; color: #5f6f80; font-weight: 500; }",
    ".kpi-title { font-size: 12px; color: #5f6f80; font-weight: 700; }"
)

# ============================================================
# Mod 1: Report Jump Sections (hyperlinked names only, no URLs shown)
# ============================================================

# --- 经营概览 report jump (after its closing </div>, before 流量转化 comment) ---
report_jump_operation = """
    <div class="report-jump-section">
        <div class="report-jump-title">报表跳转</div>
        <ul class="report-jump-list">
            <li><a href="https://elove.darryring.com/databoard/bi" target="_blank">销售看板</a></li>
            <li><a href="https://elove.darryring.com/databoard/goodsboard?type=3" target="_blank">商品看板</a></li>
            <li><a href="https://finebi.darryring.com/webroot/decision#/?activeTab=490a763f-f827-445b-baed-19cacb49dce3" target="_blank">款式毛利率</a></li>
            <li><a href="https://finebi.darryring.com/webroot/decision#/?activeTab=e1ad9666-76e7-4628-97dc-1187f13824db" target="_blank">首复购分析看板（大中华区）</a></li>
            <li><a href="https://finebi.darryring.com/webroot/decision#/?activeTab=f3d74453-529a-4108-a60b-6d74b6a6707b" target="_blank">首复购分析看板（欧美区）</a></li>
            <li>未支付订单漏斗报表（欧美区）</li>
        </ul>
    </div>
"""

html = html.replace(
    "    <!-- ===================== 流量转化情况 ===================== -->",
    report_jump_operation + "\n    <!-- ===================== 流量转化情况 ===================== -->"
)

# --- 流量转化 report jump (after its closing </div>, before 业务结构 comment) ---
report_jump_conversion = """
    <div class="report-jump-section">
        <div class="report-jump-title">报表跳转</div>
        <ul class="report-jump-list">
            <li><a href="https://finebi.darryring.com/webroot/decision#/?activeTab=ad1c62fd-d2a6-4c31-8298-861b1641d4f5" target="_blank">全站点流量看板V3.0</a></li>
            <li>线上广告投放效果看板</li>
            <li>品牌内容营销分析报表</li>
            <li>红人营销分析报表</li>
            <li>SEM搜索营销分析报表</li>
            <li>线上转化漏斗分析报表</li>
            <li>线下门店客流与预约分析报表</li>
            <li><a href="https://finebi.darryring.com/webroot/decision#/?activeTab=ad944af6-3205-4d81-81fa-16d1c38573be" target="_blank">用户行为看板（大中华区）</a></li>
        </ul>
    </div>
"""

html = html.replace(
    "    <!-- ===================== 业务结构模块 ===================== -->",
    report_jump_conversion + "\n    <!-- ===================== 业务结构模块 ===================== -->"
)

# --- 业务结构 report jump (after its closing </div>, before 供应链交付 comment) ---
report_jump_business = """
    <div class="report-jump-section">
        <div class="report-jump-title">报表跳转</div>
        <div class="report-jump-category">货</div>
        <ul class="report-jump-list">
            <li><a href="https://elove.darryring.com/databoard/goodsboard/rank" target="_blank">商品榜单</a></li>
            <li>新品专题分析报表</li>
            <li>爆款分析报表</li>
            <li>售后订单分析报表</li>
        </ul>
        <div class="report-jump-category">客</div>
        <ul class="report-jump-list">
            <li>用户购买场景分析报表</li>
            <li>高价值客户分析</li>
        </ul>
        <div class="report-jump-category">店</div>
        <ul class="report-jump-list">
            <li><a href="https://finebi.darryring.com/webroot/decision#/?activeTab=68edd970-8fc1-4523-9ca2-1843b46d61b2" target="_blank">零售销售报表</a></li>
            <li>单店模型分析</li>
        </ul>
        <div class="report-jump-category">人</div>
        <ul class="report-jump-list">
            <li>员工绩效与转化分析</li>
        </ul>
    </div>
"""

html = html.replace(
    "    <!-- ===================== 供应链交付模块 ===================== -->",
    report_jump_business + "\n    <!-- ===================== 供应链交付模块 ===================== -->"
)

# ============================================================
# Mod 2-3: Update colorizeSub regex (add 客单价, standalone 环比/同比)
# ============================================================
old_colorize = """function colorizeSub(text) {
        if (!text) return '';
        return text.replace(/(占比?环比|占比?同比|金额环比|金额同比|销售额环比|销售额同比)([:：]?\\s*)([+-]?[\\d.]+[%a-zA-Z]*)/g,
            (match, label, sep, value) => {
                if (value.startsWith('+')) return label + sep + '<span class="positive-number">' + value + '</span>';
                if (value.startsWith('-')) return label + sep + '<span class="negative-number">' + value + '</span>';
                return match;
            });
    }"""

new_colorize = """function colorizeSub(text) {
        if (!text) return '';
        return text.replace(/(销售额环比|销售额同比|客单价环比|客单价同比|金额环比|金额同比|占比环比|占比同比|环比|同比)([:：]?\\s*)([+-]?[\\d.]+[%a-zA-Z]*)/g,
            (match, label, sep, value) => {
                if (value.startsWith('+')) return label + sep + '<span class="positive-number">' + value + '</span>';
                if (value.startsWith('-')) return label + sep + '<span class="negative-number">' + value + '</span>';
                return match;
            });
    }"""

html = html.replace(old_colorize, new_colorize)

# ============================================================
# Mod 4: 非镶嵌销售额 → 非镶嵌销售额|占比 (全渠道默认)
# ============================================================
html = html.replace(
    '{id:"非镶嵌销售额",title:"非镶嵌销售额",value:"602.93万",sub:"同比:+133.8%",type:"line",trendCurr:[258,280,310,350,400,450,480,520,540,570,590,603],trendLast:[180,190,210,230,250,260,270,285,300,310,320,340]}',
    '{id:"非镶嵌销售额",title:"非镶嵌销售额|占比",value:"602.93万（5.29%）",sub:"销售额环比:+15% 销售额同比:+133.8%<br>占比环比:+0.22pp 占比同比:+3.34pp",type:"line",trendCurr:[258,280,310,350,400,450,480,520,540,570,590,603],trendLast:[180,190,210,230,250,260,270,285,300,310,320,340]}'
)

# ============================================================
# Mod 5: 复购销售占比 → 复购销售额|占比 (全渠道默认)
# ============================================================
html = html.replace(
    '{id:"复购销售占比",title:"复购销售占比",value:"5.55%",sub:"环比:-0.51pp 同比:-0.1pp",type:"line",trendCurr:[6.0,5.9,5.85,5.8,5.75,5.7,5.68,5.6,5.55,5.52,5.53,5.55],trendLast:[6.5,6.4,6.3,6.2,6.1,6.0,5.9,5.8,5.7,5.65,5.6,5.58]}',
    '{id:"复购销售占比",title:"复购销售额|占比",value:"633万（5.55%）",sub:"销售额环比:-8.2% 销售额同比:-14.5%<br>占比环比:-0.51pp 占比同比:-0.1pp",type:"line",trendCurr:[6.0,5.9,5.85,5.8,5.75,5.7,5.68,5.6,5.55,5.52,5.53,5.55],trendLast:[6.5,6.4,6.3,6.2,6.1,6.0,5.9,5.8,5.7,5.65,5.6,5.58]}'
)

# ============================================================
# Mod 6: 线下销售额 sub (add 占比环比同比)
# ============================================================
html = html.replace(
    '{id:"线下销售额",title:"销售额|占比",value:"9252万（81.1%）",sub:"环比:-7.4% 同比:-15.3%",type:"line"',
    '{id:"线下销售额",title:"销售额|占比",value:"9252万（81.1%）",sub:"销售额环比:-7.4% 销售额同比:-15.3%<br>占比环比:-0.5pp 占比同比:-1.5pp",type:"line"'
)

# ============================================================
# Mod 7: 线上销售额 sub (add 占比环比同比)
# ============================================================
html = html.replace(
    '{id:"线上销售额",title:"销售额|占比",value:"2153万（18.9%）",sub:"环比:+17.5% 同比:-6.6%",type:"line"',
    '{id:"线上销售额",title:"销售额|占比",value:"2153万（18.9%）",sub:"销售额环比:+17.5% 销售额同比:-6.6%<br>占比环比:+0.5pp 占比同比:+1.5pp",type:"line"'
)

# ============================================================
# Mod 8: 未支付订单金额占比 sub (already covered by updated regex)
# ============================================================
# No change needed - the value "环比:+2.1pp 同比:+3.5pp" will be colored by updated colorizeSub

# ============================================================
# Mod 9: 未支付订单订单数占比 → fix title + sub colored
# ============================================================
html = html.replace(
    '{id:"unpaidCountRate",title:"未支付订单订单数占比",value:"58%",sub:"环比:+1.5pp 同比:+2.8pp",type:"line"',
    '{id:"unpaidCountRate",title:"未支付订单数占比",value:"58%",sub:"环比:+1.5pp 同比:+2.8pp",type:"line"'
)

# ============================================================
# Mod 10: CS金额占比|客单价 sub (add 客单价环比同比)
# ============================================================
html = html.replace(
    '{id:"csRatePrice",title:"CS金额占比|客单价",value:"35%（8,500元）",sub:"占比环比:+1.2pp 占比同比:+3.8pp",type:"line"',
    '{id:"csRatePrice",title:"CS金额占比|客单价",value:"35%（8,500元）",sub:"占比环比:+1.2pp 占比同比:+3.8pp<br>客单价环比:+5% 客单价同比:+8%",type:"line"'
)

# ============================================================
# Mod 11: PS金额占比|客单价 sub (add 客单价环比同比)
# ============================================================
html = html.replace(
    '{id:"psRatePrice",title:"PS金额占比|客单价",value:"42%（6,200元）",sub:"占比环比:-0.5pp 占比同比:+1.2pp",type:"line"',
    '{id:"psRatePrice",title:"PS金额占比|客单价",value:"42%（6,200元）",sub:"占比环比:-0.5pp 占比同比:+1.2pp<br>客单价环比:-3% 客单价同比:+2%",type:"line"'
)

# ============================================================
# channelKpiMap updates for consistency
# ============================================================

# --- 非镶嵌销售额 entries in channelKpiMap ---
html = html.replace(
    "'非镶嵌销售额': {value:\"444万\", sub:\"同比:+80%\"}",
    "'非镶嵌销售额': {value:\"444万（4.8%）\", sub:\"销售额环比:+10% 销售额同比:+80%<br>占比环比:+0.5pp 占比同比:+3.1pp\"}"
)
html = html.replace(
    "'非镶嵌销售额': {value:\"261万\", sub:\"同比:+50%\"}",
    "'非镶嵌销售额': {value:\"261万（12.2%）\", sub:\"销售额环比:+20% 销售额同比:+50%<br>占比环比:+0.8pp 占比同比:+2.5pp\"}"
)
html = html.replace(
    "'非镶嵌销售额': {value:\"48万\", sub:\"同比:+20%\"}",
    "'非镶嵌销售额': {value:\"48万（8%）\", sub:\"销售额环比:+12% 销售额同比:+20%<br>占比环比:-0.5pp 占比同比:-1pp\"}"
)
html = html.replace(
    "'非镶嵌销售额': {value:\"21万\", sub:\"同比:+15%\"}",
    "'非镶嵌销售额': {value:\"21万（6%）\", sub:\"销售额环比:+8% 销售额同比:+15%<br>占比环比:-0.2pp 占比同比:-1pp\"}"
)
html = html.replace(
    "'非镶嵌销售额': {value:\"9.6万\", sub:\"同比:+50%\"}",
    "'非镶嵌销售额': {value:\"9.6万（12%）\", sub:\"销售额环比:+18% 销售额同比:+50%<br>占比环比:+1pp 占比同比:+2pp\"}"
)

# --- 复购销售占比 entries in channelKpiMap ---
html = html.replace(
    "'复购销售占比': {value:\"5.2%\", sub:\"环比:-0.7pp 同比:-0.2pp\"}",
    "'复购销售占比': {value:\"481万（5.2%）\", sub:\"销售额环比:-8% 销售额同比:-15%<br>占比环比:-0.7pp 占比同比:-0.2pp\"}"
)
html = html.replace(
    "'复购销售占比': {value:\"5.8%\", sub:\"环比:+0.1pp 同比:-0.3pp\"}",
    "'复购销售占比': {value:\"125万（5.8%）\", sub:\"销售额环比:+18% 销售额同比:-3%<br>占比环比:+0.1pp 占比同比:-0.3pp\"}"
)
html = html.replace(
    "'复购销售占比': {value:\"4.2%\", sub:\"环比:+0.3pp 同比:+0.5pp\"}",
    "'复购销售占比': {value:\"25万（4.2%）\", sub:\"销售额环比:+12% 销售额同比:+8%<br>占比环比:+0.3pp 占比同比:+0.5pp\"}"
)
html = html.replace(
    "'复购销售占比': {value:\"5.0%\", sub:\"环比:+0.1pp 同比:+0.3pp\"}",
    "'复购销售占比': {value:\"17.5万（5.0%）\", sub:\"销售额环比:+7% 销售额同比:+10%<br>占比环比:+0.1pp 占比同比:+0.3pp\"}"
)
html = html.replace(
    "'复购销售占比': {value:\"3.8%\", sub:\"环比:+0.5pp 同比:+1pp\"}",
    "'复购销售占比': {value:\"3万（3.8%）\", sub:\"销售额环比:+20% 销售额同比:+35%<br>占比环比:+0.5pp 占比同比:+1pp\"}"
)

# --- 线下销售额 sub entries in channelKpiMap (add 占比环比同比) ---
html = html.replace(
    "'线下销售额': {value:\"9252万（100%）\", sub:\"环比:-7.4% 同比:-15.3%\"}",
    "'线下销售额': {value:\"9252万（100%）\", sub:\"销售额环比:-7.4% 销售额同比:-15.3%<br>占比环比:0pp 占比同比:0pp\"}"
)
html = html.replace(
    "'线下销售额': {value:\"0万（0%）\", sub:\"—\"}",
    "'线下销售额': {value:\"0万（0%）\", sub:\"—<br>占比环比:0pp 占比同比:0pp\"}"
)
html = html.replace(
    "'线下销售额': {value:\"100万（16.7%）\", sub:\"环比:+5% 同比:-2%\"}",
    "'线下销售额': {value:\"100万（16.7%）\", sub:\"销售额环比:+5% 销售额同比:-2%<br>占比环比:-1pp 占比同比:-2pp\"}"
)
html = html.replace(
    "'线下销售额': {value:\"200万（57.1%）\", sub:\"环比:+4% 同比:+5%\"}",
    "'线下销售额': {value:\"200万（57.1%）\", sub:\"销售额环比:+4% 销售额同比:+5%<br>占比环比:-0.5pp 占比同比:-1pp\"}"
)
html = html.replace(
    "'线下销售额': {value:\"20万（25%）\", sub:\"环比:+5% 同比:+10%\"}",
    "'线下销售额': {value:\"20万（25%）\", sub:\"销售额环比:+5% 销售额同比:+10%<br>占比环比:-0.5pp 占比同比:-1pp\"}"
)

# --- 线上销售额 sub entries in channelKpiMap (add 占比环比同比) ---
html = html.replace(
    "'线上销售额': {value:\"500万（83.3%）\", sub:\"环比:+12% 同比:+8%\"}",
    "'线上销售额': {value:\"500万（83.3%）\", sub:\"销售额环比:+12% 销售额同比:+8%<br>占比环比:+1pp 占比同比:+2pp\"}"
)
html = html.replace(
    "'线上销售额': {value:\"150万（42.9%）\", sub:\"环比:+10% 同比:+12%\"}",
    "'线上销售额': {value:\"150万（42.9%）\", sub:\"销售额环比:+10% 销售额同比:+12%<br>占比环比:+0.5pp 占比同比:+1pp\"}"
)
html = html.replace(
    "'线上销售额': {value:\"60万（75%）\", sub:\"环比:+20% 同比:+30%\"}",
    "'线上销售额': {value:\"60万（75%）\", sub:\"销售额环比:+20% 销售额同比:+30%<br>占比环比:+0.5pp 占比同比:+1pp\"}"
)

# ============================================================
# Write output
# ============================================================
with open(OUT, "w", encoding="utf-8") as f:
    f.write(html)

print(f"OK: {OUT}")
print(f"Size: {len(html)} chars, {html.count(chr(10))} lines")
