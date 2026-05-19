# -*- coding: utf-8 -*-
"""
Build script: Generate 一级报表原型20260519-2.html from 一级报表原型20260518.html
Fixes: CD data structure (add allTab, chinaTab)
Modifications 1-11 as specified by user
"""
import re
import json

BASE = r'C:\Users\dr005108\WorkBuddy\2026-05-13-task-2\一级报表原型20260518.html'
OUTPUT = r'C:\Users\dr005108\WorkBuddy\2026-05-13-task-2\一级报表原型20260519-2.html'

with open(BASE, 'r', encoding='utf-8') as f:
    content = f.read()

# ============================================================
# STEP 0: Fix CD data structure
# ============================================================
# Extract orphaned europeTab/asiaTab/emergingTab data from lines 210-212
lines = content.split('\n')
orphaned_lines = []
for i, line in enumerate(lines):
    stripped = line.strip()
    if stripped.startswith('europeTab:{') or stripped.startswith('asiaTab:{') or stripped.startswith('emergingTab:{'):
        orphaned_lines.append((i, line))

print(f"Found {len(orphaned_lines)} orphaned CD data lines at indices: {[x[0] for x in orphaned_lines]}")

# Extract the data objects (strip trailing comma)
europe_raw = lines[orphaned_lines[0][0]].strip().rstrip(',\n')
asia_raw = lines[orphaned_lines[1][0]].strip().rstrip(',\n')
emerging_raw = lines[orphaned_lines[2][0]].strip().rstrip(',\n')

# europe_raw, asia_raw, emerging_raw already contain the full key:value data

# Build allTab data (aggregated mock data for all regions)
allTab_data = """allTab:{overall:[{title:"访问用户次数",value:"98.47万",sub:"环比:-5.2% 同比:-10.2%",curr:[112,110,108,106,105,103,101,100,99.5,99,98.8,98.47],last:[118,116,114,113,112,111,110,109,108,107,106,105]},{title:"成交订单数",value:"18,650单",sub:"环比:-2.1% 同比:-8.5%",curr:[20200,20100,20000,19900,19800,19600,19500,19300,19100,18900,18750,18650],last:[21800,21600,21400,21200,21000,20800,20600,20400,20200,20000,19800,19600]},{title:"支付转化率",value:"2.41%",sub:"环比:+0.05pp 同比:-0.18pp",curr:[2.3,2.32,2.33,2.35,2.36,2.37,2.38,2.39,2.4,2.405,2.41,2.41],last:[2.5,2.52,2.53,2.54,2.55,2.56,2.57,2.58,2.59,2.59,2.59,2.59]},{title:"平均订单金额",value:"6,112元",sub:"环比:+1.2% 同比:-3.5%",curr:[6350,6330,6310,6290,6270,6250,6230,6210,6190,6150,6130,6112],last:[6100,6120,6140,6160,6180,6200,6220,6240,6260,6280,6300,6320]},{title:"平均订单商品数",value:"1.08件",sub:"环比:-0.01件 同比:+0.01件",curr:[1.07,1.07,1.07,1.07,1.08,1.08,1.08,1.08,1.08,1.08,1.08,1.08],last:[1.06,1.06,1.07,1.07,1.07,1.07,1.07,1.07,1.07,1.07,1.07,1.07]}],offline:{kpis:[{title:"过店客流",value:"28.5万",sub:"环比:-6% 同比:-12%",curr:[33500,33000,32500,32000,31500,31000,30500,30000,29600,29200,28800,28500],last:[35000,34500,34000,33500,33000,32500,32000,31500,31000,30600,30200,29800]},{title:"进店客流",value:"3.42万",sub:"环比:-8% 同比:-12%",curr:[3950,3900,3850,3800,3750,3700,3650,3600,3550,3500,3450,3420],last:[4400,4350,4300,4250,4200,4150,4100,4050,4000,3950,3900,3850]},{title:"进店率",value:"12.0%",sub:"环比:-0.3pp 同比:-0.1pp",curr:[11.8,11.8,11.85,11.85,11.9,11.9,11.95,12,12,12,12,12],last:[12.57,12.61,12.65,12.69,12.73,12.77,12.81,12.85,12.9,12.9,12.9,12.9]},{title:"加粉(企微)",value:"0.86万",sub:"环比:-5% 同比:-10%",curr:[980,970,960,950,940,930,920,910,900,890,880,860],last:[1050,1040,1030,1020,1010,1000,990,980,970,960,950,940]},{title:"成交客流",value:"0.52万",sub:"环比:-3% 同比:-8%",curr:[570,568,565,562,560,558,556,554,552,550,545,520],last:[610,608,605,602,600,598,596,594,592,590,588,585]},{title:"支付转化率",value:"15.2%",sub:"环比:+0.3pp 同比:-0.5pp",curr:[14.5,14.6,14.7,14.8,14.9,15,15,15.1,15.1,15.2,15.2,15.2],last:[15.5,15.6,15.7,15.8,15.8,15.9,15.9,16,16,16,16,16]},{title:"预约到店数",value:"1,850个",sub:"环比:-4% 同比:-6%",curr:[2050,2030,2010,1990,1970,1950,1930,1910,1890,1870,1860,1850],last:[2100,2080,2060,2040,2020,2000,1980,1960,1940,1920,1910,1900]},{title:"预约到店率",value:"54.1%",sub:"环比:+0.5pp 同比:+1.2pp",curr:[52,52.2,52.5,52.8,53,53.2,53.5,53.7,53.9,54,54,54.1],last:[50,50.5,51,51.5,52,52.2,52.5,52.8,53,53,53,53]},{title:"平均订单金额",value:"12,800元",sub:"环比:-2% 同比:-5%",curr:[13500,13400,13300,13200,13100,13000,12900,12800,12700,12600,12500,12800],last:[13000,13100,13200,13300,13400,13500,13500,13600,13600,13700,13700,13800]},{title:"平均订单商品数",value:"1.15件",sub:"环比:-0.01件 同比:持平",curr:[1.16,1.16,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15],last:[1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15]}],funnel:{steps:["过店客流","进店客流","加粉(企微)","成交客流"],curr:[28500,3420,860,520],last:[29800,3850,940,585]},funnelRates:[{title:"进店率",curr:[11.8,11.8,11.85,11.85,11.9,11.9,11.95,12,12,12,12,12],last:[12.57,12.61,12.65,12.69,12.73,12.77,12.81,12.85,12.9,12.9,12.9,12.9]},{title:"加粉率",curr:[24.8,24.9,25,25.1,25.2,25.3,25.3,25.4,25.4,25.5,25.5,25.1],last:[25,25.1,25.2,25.3,25.4,25.5,25.5,25.6,25.6,25.7,25.7,25.8]},{title:"成交转化率",curr:[60,60,60,60,60,60,60,60,60,60,60,60.5],last:[62,62,62,62,62,62,62,62,62,62,62,62]}],detailRows:[{r:"全渠道",p:"28.5万",pY:"-12%",e:"3.42万",eY:"-12%",pr:"15.2%",prY:"-0.5pp",a:"1850个",aY:"-6%",ar:"54.1%",arY:"+1.2pp",o:"12,800元",oY:"-5%",i:"1.15件",iY:"持平"},{r:"华南区",p:"5.2万",pY:"-15%",e:"0.65万",eY:"-18%",pr:"14.5%",prY:"-0.8pp",a:"380个",aY:"-10%",ar:"52%",arY:"-1.5pp",o:"12,500元",oY:"-6%",i:"1.14件",iY:"-0.01"},{r:"华北区",p:"4.5万",pY:"-10%",e:"0.58万",eY:"-11%",pr:"15.8%",prY:"-0.3pp",a:"420个",aY:"-5%",ar:"55%",arY:"+0.8pp",o:"13,200元",oY:"-4%",i:"1.16件",iY:"持平"},{r:"华东区",p:"4.2万",pY:"-8%",e:"0.52万",eY:"-9%",pr:"15.5%",prY:"-0.2pp",a:"350个",aY:"-4%",ar:"53.5%",arY:"+1pp",o:"13,000元",oY:"-3%",i:"1.15件",iY:"持平"},{r:"西南区",p:"3.8万",pY:"-12%",e:"0.45万",eY:"-14%",pr:"14.8%",prY:"-0.6pp",a:"280个",aY:"-8%",ar:"51.8%",arY:"-0.5pp",o:"12,600元",oY:"-5%",i:"1.15件",iY:"-0.01"},{r:"欧美区",p:"1.6万",pY:"-15%",e:"0.22万",eY:"-20%",pr:"6.5%",prY:"-0.6pp",a:"120个",aY:"-5%",ar:"65%",arY:"+0.8pp",o:"10,500元",oY:"-8%",i:"1.12件",iY:"-0.02"},{r:"亚太区",p:"2.3万",pY:"+1%",e:"0.42万",eY:"-2%",pr:"7.2%",prY:"-0.3pp",a:"200个",aY:"+8%",ar:"71%",arY:"+3pp",o:"11,800元",oY:"-3%",i:"1.15件",iY:"-0.12"},{r:"新兴国家区",p:"0.8万",pY:"+10%",e:"0.05万",eY:"+5%",pr:"5%",prY:"+0.2pp",a:"30个",aY:"+10%",ar:"55%",arY:"+2pp",o:"8,500元",oY:"-10%",i:"1.08件",iY:"-0.02"}]},online:{kpis:[{title:"访问UV",value:"70万",sub:"环比:-4% 同比:-9%",curr:[80,79,78,77,76,75,74,73,72,71,70.5,70],last:[82,81,80,79,78,77,76,75,74,73,72,71]},{title:"查看商品",value:"32万",sub:"环比:-3% 同比:-7%",curr:[35,34.5,34,33.5,33,32.8,32.5,32.3,32.2,32.1,32,32],last:[38,37.5,37,36.5,36,35.8,35.5,35.3,35,34.8,34.5,34.2]},{title:"加购",value:"8.5万",sub:"环比:-2% 同比:-5%",curr:[9.2,9.1,9,8.9,8.8,8.7,8.6,8.6,8.55,8.52,8.51,8.5],last:[9.8,9.7,9.6,9.5,9.4,9.3,9.2,9.1,9,8.9,8.8,8.7]},{title:"发起结账",value:"5.2万",sub:"环比:-1% 同比:-4%",curr:[5.6,5.55,5.5,5.48,5.45,5.42,5.4,5.38,5.35,5.32,5.3,5.2],last:[6,5.95,5.9,5.85,5.8,5.75,5.7,5.65,5.6,5.55,5.5,5.45]},{title:"支付信息",value:"3.8万",sub:"环比:+1% 同比:-3%",curr:[3.9,3.88,3.85,3.83,3.82,3.81,3.8,3.8,3.8,3.8,3.8,3.8],last:[4.2,4.18,4.15,4.12,4.1,4.08,4.05,4.02,4,3.98,3.95,3.92]},{title:"购买",value:"1.82万",sub:"环比:+2% 同比:-5%",curr:[1.85,1.84,1.84,1.83,1.83,1.82,1.82,1.82,1.82,1.82,1.82,1.82],last:[2.1,2.08,2.06,2.04,2.02,2,1.98,1.96,1.94,1.92,1.9,1.88]},{title:"上传ID",value:"0.95万",sub:"环比:+1% 同比:-6%",curr:[1.02,1.01,1.01,1,1,0.99,0.98,0.97,0.96,0.955,0.95,0.95],last:[1.15,1.14,1.13,1.12,1.1,1.08,1.06,1.04,1.02,1.01,1,0.99]},{title:"上传人脸",value:"0.82万",sub:"环比:+1.5% 同比:-4%",curr:[0.85,0.845,0.84,0.835,0.83,0.825,0.82,0.82,0.82,0.82,0.82,0.82],last:[0.95,0.94,0.93,0.92,0.91,0.9,0.89,0.88,0.87,0.86,0.855,0.85]}],funnel:{steps:["访问UV","查看商品","加购","发起结账","支付信息","购买","上传ID","上传人脸"],curr:[700000,320000,85000,52000,38000,18200,9500,8200],last:[710000,342000,87000,54500,39200,18800,9900,8500]},funnelRates:[{title:"查看商品率",curr:[45.7,45.6,45.5,45.3,45.2,45.1,45,44.9,44.9,44.9,44.9,45.7],last:[48.2,48.1,48,47.9,47.8,47.7,47.6,47.5,47.4,47.3,47.2,47.1]},{title:"加购率",curr:[26.6,26.5,26.5,26.4,26.4,26.4,26.3,26.3,26.3,26.3,26.3,26.6],last:[25.4,25.4,25.4,25.3,25.3,25.3,25.2,25.2,25.2,25.2,25.2,25.1]},{title:"结账发起率",curr:[61.2,61.1,61.1,61,61,60.9,60.8,60.8,60.8,60.8,60.8,61.2],last:[62.6,62.5,62.5,62.4,62.4,62.3,62.2,62.2,62.2,62.1,62.1,62]},{title:"支付信息率",curr:[73.1,73,72.9,72.8,72.8,72.7,72.6,72.5,72.5,72.5,72.5,73.1],last:[71.9,71.8,71.8,71.7,71.6,71.5,71.4,71.3,71.3,71.2,71.2,71.1]},{title:"购买率",curr:[47.9,47.5,47.3,47.2,47.1,47,46.9,46.8,46.8,46.8,46.8,47.9],last:[48,47.9,47.8,47.7,47.6,47.5,47.4,47.3,47.2,47.1,47,46.9]},{title:"上传ID率",curr:[52.2,52.1,52,51.9,51.8,51.7,51.6,51.5,51.4,51.3,51.2,52.2],last:[52.7,52.6,52.5,52.4,52.3,52.2,52.1,52,51.9,51.8,51.7,51.6]},{title:"上传人脸率",curr:[86.3,86.2,86.1,86,86,85.9,85.8,85.7,85.7,85.7,85.7,86.3],last:[85.9,85.8,85.7,85.6,85.5,85.4,85.3,85.2,85.1,85,84.9,84.8]}],detailRows:[{ch:"电商平台",pv:"185万",pvY:"-8%",uv:"48万",uvY:"-7%",pr:"2.8%",prY:"-0.3pp",am:"4,500元",amY:"-5%",ai:"1.05件",aiY:"-0.02",du:"186s",duY:"-8s"},{ch:"直播平台",pv:"52万",pvY:"+12%",uv:"15万",uvY:"+10%",pr:"1.8%",prY:"+0.1pp",am:"2,800元",amY:"+3%",ai:"1.02件",aiY:"+0.01",du:"95s",duY:"+5s"},{ch:"官方渠道",pv:"8万",pvY:"-5%",uv:"5万",uvY:"-3%",pr:"1.2%",prY:"-0.1pp",am:"3,200元",amY:"-2%",ai:"1.08件",aiY:"持平",du:"142s",duY:"-3s"},{ch:"独立站(欧美)",pv:"25万",pvY:"+8%",uv:"12万",uvY:"+5%",pr:"2.1%",prY:"+0.2pp",am:"2,750元",amY:"+2%",ai:"1.15件",aiY:"+0.02",du:"168s",duY:"+10s"}]}}"""

# Build chinaTab data (大中华区)
chinaTab_data = """chinaTab:{overall:[{title:"访问用户次数",value:"82.47万",sub:"环比:-8.2% 同比:-15.1%",curr:[98,96,94,92,91,89,87,86,85,84,83.5,82.47],last:[105,103,102,100,99,98,97,96,95,94,93,92]},{title:"成交订单数",value:"14,850单",sub:"环比:-3.5% 同比:-12%",curr:[16500,16400,16300,16200,16100,15900,15800,15600,15400,15200,15000,14850],last:[18000,17800,17600,17400,17200,17000,16800,16600,16400,16200,16000,15800]},{title:"支付转化率",value:"2.18%",sub:"环比:-0.05pp 同比:-0.22pp",curr:[2.2,2.19,2.19,2.19,2.19,2.19,2.18,2.18,2.18,2.18,2.18,2.18],last:[2.45,2.44,2.43,2.42,2.41,2.4,2.4,2.4,2.4,2.4,2.4,2.4]},{title:"平均订单金额",value:"7,150元",sub:"环比:+0.5% 同比:-2.8%",curr:[7350,7320,7290,7260,7230,7200,7180,7160,7150,7150,7150,7150],last:[6900,6920,6940,6960,6980,7000,7020,7040,7060,7080,7100,7120]},{title:"平均订单商品数",value:"1.08件",sub:"环比:持平 同比:+0.01件",curr:[1.07,1.07,1.07,1.07,1.07,1.08,1.08,1.08,1.08,1.08,1.08,1.08],last:[1.06,1.06,1.06,1.07,1.07,1.07,1.07,1.07,1.07,1.07,1.07,1.07]}],offline:{kpis:[{title:"过店客流",value:"24.8万",sub:"环比:-7% 同比:-13%",curr:[29500,29000,28500,28000,27500,27000,26500,26000,25600,25200,25000,24800],last:[32000,31500,31000,30500,30000,29500,29000,28500,28000,27500,27200,26800]},{title:"进店客流",value:"2.95万",sub:"环比:-9% 同比:-13%",curr:[3450,3400,3350,3300,3250,3200,3150,3100,3050,3000,2980,2950],last:[3950,3900,3850,3800,3750,3700,3650,3600,3550,3500,3480,3450]},{title:"进店率",value:"11.9%",sub:"环比:-0.3pp 同比:-0.2pp",curr:[11.7,11.7,11.75,11.75,11.8,11.85,11.85,11.9,11.9,11.9,11.9,11.9],last:[12.34,12.38,12.42,12.46,12.5,12.54,12.58,12.63,12.68,12.68,12.68,12.68]},{title:"加粉(企微)",value:"0.74万",sub:"环比:-5% 同比:-10%",curr:[850,840,830,820,810,800,790,780,770,760,750,740],last:[950,940,930,920,910,900,890,880,870,860,850,840]},{title:"成交客流",value:"0.44万",sub:"环比:-3% 同比:-9%",curr:[490,488,485,482,480,478,475,472,470,468,465,440],last:[580,578,575,572,570,568,565,562,560,558,555,550]},{title:"支付转化率",value:"14.9%",sub:"环比:+0.2pp 同比:-0.6pp",curr:[14.2,14.3,14.4,14.5,14.6,14.7,14.7,14.8,14.8,14.9,14.9,14.9],last:[15.5,15.5,15.6,15.6,15.7,15.7,15.8,15.8,15.8,15.9,15.9,15.9]},{title:"预约到店数",value:"1,430个",sub:"环比:-4.5% 同比:-7%",curr:[1600,1580,1560,1540,1520,1500,1480,1460,1440,1430,1420,1430],last:[1700,1680,1660,1640,1620,1600,1580,1560,1540,1530,1520,1510]},{title:"预约到店率",value:"48.5%",sub:"环比:+0.3pp 同比:+0.8pp",curr:[46,46.2,46.5,46.8,47,47.2,47.5,47.8,48,48.2,48.3,48.5],last:[46,46.5,47,47.2,47.5,47.8,48,48,48,48,48,48]},{title:"平均订单金额",value:"13,500元",sub:"环比:-1.5% 同比:-4%",curr:[14200,14100,14000,13900,13800,13700,13600,13500,13400,13300,13200,13500],last:[13400,13500,13600,13700,13800,13900,14000,14000,14100,14100,14200,14200]},{title:"平均订单商品数",value:"1.16件",sub:"环比:-0.01件 同比:+0.01件",curr:[1.17,1.17,1.16,1.16,1.16,1.16,1.16,1.16,1.16,1.16,1.16,1.16],last:[1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15,1.15]}],funnel:{steps:["过店客流","进店客流","加粉(企微)","成交客流"],curr:[24800,2950,740,440],last:[26800,3450,840,550]},funnelRates:[{title:"进店率",curr:[11.7,11.7,11.75,11.75,11.8,11.85,11.85,11.9,11.9,11.9,11.9,11.9],last:[12.34,12.38,12.42,12.46,12.5,12.54,12.58,12.63,12.68,12.68,12.68,12.68]},{title:"加粉率",curr:[24.6,24.7,24.8,24.8,24.9,25,25,25.1,25.1,25.2,25.2,25.1],last:[24.3,24.4,24.5,24.6,24.7,24.8,24.8,24.9,24.9,25,25,25]},{title:"成交转化率",curr:[59.5,59.5,59.5,59.5,59.6,59.6,59.6,59.6,59.6,59.6,59.6,59.5],last:[65.5,65.5,65.5,65.5,65.5,65.5,65.5,65.5,65.5,65.5,65.5,65.5]}],detailRows:[{r:"全渠道合计",p:"24.8万",pY:"-13%",e:"2.95万",eY:"-13%",pr:"14.9%",prY:"-0.6pp",a:"1430个",aY:"-7%",ar:"48.5%",arY:"+0.8pp",o:"13,500元",oY:"-4%",i:"1.16件",iY:"+0.01"},{r:"华南区",p:"5.2万",pY:"-15%",e:"0.65万",eY:"-18%",pr:"14.5%",prY:"-0.8pp",a:"380个",aY:"-10%",ar:"52%",arY:"-1.5pp",o:"12,500元",oY:"-6%",i:"1.14件",iY:"-0.01"},{r:"华北区",p:"4.5万",pY:"-10%",e:"0.58万",eY:"-11%",pr:"15.8%",prY:"-0.3pp",a:"420个",aY:"-5%",ar:"55%",arY:"+0.8pp",o:"13,200元",oY:"-4%",i:"1.16件",iY:"持平"},{r:"华东区",p:"4.2万",pY:"-8%",e:"0.52万",eY:"-9%",pr:"15.5%",prY:"-0.2pp",a:"350个",aY:"-4%",ar:"53.5%",arY:"+1pp",o:"13,000元",oY:"-3%",i:"1.15件",iY:"持平"},{r:"西南区",p:"3.8万",pY:"-12%",e:"0.45万",eY:"-14%",pr:"14.8%",prY:"-0.6pp",a:"280个",aY:"-8%",ar:"51.8%",arY:"-0.5pp",o:"12,600元",oY:"-5%",i:"1.15件",iY:"-0.01"}]},online:{kpis:[{title:"访问UV",value:"58万",sub:"环比:-5% 同比:-12%",curr:[66,65,64,63,62,61,60,59.5,59,58.5,58.2,58],last:[72,71,70,69,68,67,66,65,64,63,62,61]},{title:"查看商品",value:"26万",sub:"环比:-4% 同比:-9%",curr:[29,28.5,28,27.5,27,26.8,26.5,26.3,26.2,26.1,26,26],last:[32,31.5,31,30.5,30,29.5,29,28.5,28.2,28,27.8,27.5]},{title:"加购",value:"6.8万",sub:"环比:-3% 同比:-7%",curr:[7.5,7.4,7.3,7.2,7.1,7,6.9,6.85,6.82,6.81,6.8,6.8],last:[8.2,8.1,8,7.9,7.8,7.7,7.6,7.5,7.4,7.3,7.2,7.1]},{title:"发起结账",value:"4.1万",sub:"环比:-2% 同比:-5%",curr:[4.4,4.38,4.35,4.32,4.3,4.28,4.25,4.22,4.2,4.18,4.15,4.1],last:[4.8,4.75,4.7,4.65,4.6,4.55,4.5,4.45,4.4,4.35,4.3,4.25]},{title:"支付信息",value:"3万",sub:"环比:持平 同比:-4%",curr:[3.1,3.08,3.05,3.03,3.02,3.01,3,3,3,3,3,3],last:[3.5,3.48,3.45,3.42,3.4,3.38,3.35,3.32,3.3,3.28,3.25,3.22]},{title:"购买",value:"1.42万",sub:"环比:+1% 同比:-6%",curr:[1.44,1.43,1.43,1.43,1.42,1.42,1.42,1.42,1.42,1.42,1.42,1.42],last:[1.7,1.68,1.66,1.64,1.62,1.6,1.58,1.56,1.54,1.52,1.5,1.48]},{title:"上传ID",value:"0.75万",sub:"环比:+1% 同比:-7%",curr:[0.82,0.81,0.8,0.79,0.78,0.77,0.76,0.755,0.75,0.75,0.75,0.75],last:[0.95,0.94,0.93,0.92,0.9,0.88,0.86,0.84,0.82,0.81,0.8,0.78]},{title:"上传人脸",value:"0.64万",sub:"环比:+1% 同比:-5%",curr:[0.66,0.655,0.65,0.645,0.64,0.64,0.64,0.64,0.64,0.64,0.64,0.64],last:[0.78,0.77,0.76,0.75,0.74,0.73,0.72,0.71,0.7,0.69,0.68,0.67]}],funnel:{steps:["访问UV","查看商品","加购","发起结账","支付信息","购买","上传ID","上传人脸"],curr:[580000,260000,68000,41000,30000,14200,7500,6400],last:[610000,275000,71000,42500,32200,14800,7800,6700]},funnelRates:[{title:"查看商品率",curr:[44.8,44.6,44.4,44.3,44.2,44.1,44,43.9,43.9,43.9,43.9,44.8],last:[45.1,45,44.9,44.8,44.7,44.6,44.5,44.4,44.3,44.2,44.1,44]},{title:"加购率",curr:[26.2,26.1,26,25.9,25.9,25.8,25.7,25.7,25.7,25.7,25.7,26.2],last:[25.8,25.8,25.8,25.7,25.7,25.6,25.5,25.4,25.4,25.3,25.3,25.2]},{title:"结账发起率",curr:[60.3,60.2,60.1,60,59.9,59.8,59.7,59.6,59.6,59.6,59.6,60.3],last:[59.9,59.8,59.7,59.6,59.5,59.4,59.3,59.2,59.1,59,58.9,58.8]},{title:"支付信息率",curr:[73.2,73.1,73,72.9,72.8,72.7,72.6,72.5,72.5,72.5,72.5,73.2],last:[75.8,75.6,75.5,75.3,75.1,74.9,74.7,74.5,74.3,74.1,73.9,73.7]},{title:"购买率",curr:[47.3,47.2,47.1,47,46.9,46.8,46.7,46.6,46.6,46.6,46.6,47.3],last:[48.4,48.3,48.2,48.1,48,47.9,47.8,47.7,47.6,47.5,47.4,47.3]},{title:"上传ID率",curr:[52.8,52.7,52.6,52.5,52.4,52.3,52.2,52.1,52,51.9,51.8,52.8],last:[52.9,52.8,52.7,52.6,52.5,52.4,52.3,52.2,52.1,52,51.9,51.8]},{title:"上传人脸率",curr:[85.3,85.2,85.1,85,85,84.9,84.8,84.7,84.7,84.7,84.7,85.3],last:[85.9,85.8,85.7,85.6,85.5,85.4,85.3,85.2,85.1,85,84.9,84.8]}],detailRows:[{ch:"电商平台",pv:"152万",pvY:"-10%",uv:"38万",uvY:"-9%",pr:"2.5%",prY:"-0.4pp",am:"4,800元",amY:"-3%",ai:"1.05件",aiY:"-0.01",du:"192s",duY:"-10s"},{ch:"直播平台",pv:"42万",pvY:"+15%",uv:"12万",uvY:"+12%",pr:"1.5%",prY:"+0.2pp",am:"2,600元",amY:"+5%",ai:"1.02件",aiY:"+0.01",du:"88s",duY:"+3s"},{ch:"官方渠道",pv:"7万",pvY:"-6%",uv:"4.5万",uvY:"-4%",pr:"1.0%",prY:"-0.1pp",am:"3,500元",amY:"-1%",ai:"1.08件",aiY:"持平",du:"138s",duY:"-2s"}]}}"""

# Build the complete CD object
cd_js = f"const CD={{{allTab_data},{chinaTab_data},{europe_raw},{asia_raw},{emerging_raw}}};"

# Remove the orphaned lines (210-212) and the stray }; (213)
# Remove lines at indices 209, 210, 211, 212 (0-indexed)
new_lines = []
skip_indices = {209, 210, 211, 212}
for i, line in enumerate(lines):
    if i not in skip_indices:
        new_lines.append(line)

content = '\n'.join(new_lines)

# Insert the CD object after the handleOverviewChannelChange function
# Find a good insertion point - after the function definitions, before the Helper functions
insert_marker = '// Helper: render KPI cards with click-to-trend'
content = content.replace(insert_marker, cd_js + '\n\n' + insert_marker)

print("CD data structure fixed.")

# ============================================================
# Modification 2 & 3: Fix colorizeSub regex to handle plain 环比/同比
# ============================================================
# Also need to add CM (common months) const and convCharts if not present
old_colorize = '''function colorizeSub(t){if(!t)return'';return t.replace(/(占比?环比|占比?同比|金额环比|金额同比|销售额环比|销售额同比|客单价环比|客单价同比)([:：]?\\s*)([+-]?[\\d.]+[%a-zA-Z]*)/g,(m,l,s,v)=>{if(v.startsWith('+'))return l+s+'<span class="positive-number">'+v+'</span>';if(v.startsWith('-'))return l+s+'<span class="negative-number">'+v+'</span>';return m;});}'''

new_colorize = '''function colorizeSub(t){if(!t)return'';return t.replace(/(销售额环比|销售额同比|客单价环比|客单价同比|金额环比|金额同比|占比环比|占比同比|环比|同比)([:：]?\\s*)([+-]?[\\d.]+[%a-zA-Z]*)/g,(m,l,s,v)=>{if(v.startsWith('+'))return l+s+'<span class="positive-number">'+v+'</span>';if(v.startsWith('-'))return l+s+'<span class="negative-number">'+v+'</span>';return m;});}'''

content = content.replace(old_colorize, new_colorize)
print("Modification 2&3: colorizeSub regex updated for plain 环比/同比.")

# Also ensure CM (common months array) and convCharts are defined
if 'const CM=' not in content:
    cm_marker = '// Helper: render KPI cards with click-to-trend'
    content = content.replace(cm_marker, 'const CM=[\'05月\',\'06月\',\'07月\',\'08月\',\'09月\',\'10月\',\'11月\',\'12月\',\'01月\',\'02月\',\'03月\',\'04月\'];\nlet convCharts={};\nfunction disposeConvCharts(){Object.values(convCharts).forEach(c=>{try{c.dispose();}catch(e){}});convCharts={};}\n\n' + cm_marker)
    print("Added CM const and convCharts/disposeConvCharts.")

# ============================================================
# Modification 4: 非镶嵌销售额|占比 format (already correct in 0518, ensure format)
# ============================================================
# Already in correct format: value="602.93万(5.29%)", sub has 销售额环比同比 + 占比环比同比
# The value format needs to use full-width parenthesis
content = content.replace(
    '{id:"非镶嵌销售额",title:"非镶嵌销售额|占比",value:"602.93万(5.29%)"',
    '{id:"非镶嵌销售额",title:"非镶嵌销售额|占比",value:"602.93万（5.29%）"'
)
print("Modification 4: 非镶嵌销售额|占比 format ensured.")

# ============================================================
# Modification 5: 复购销售额|占比 format
# ============================================================
content = content.replace(
    '{id:"复购销售占比",title:"复购销售额|占比",value:"633万(5.55%)"',
    '{id:"复购销售占比",title:"复购销售额|占比",value:"633万（5.55%）"'
)
print("Modification 5: 复购销售额|占比 format ensured.")

# ============================================================
# Modification 6: 线下销售 销售额|占比 format (already correct, ensure value format)
# ============================================================
content = content.replace(
    '{id:"线下销售额",title:"销售额|占比",value:"9252万(81.1%)"',
    '{id:"线下销售额",title:"销售额|占比",value:"9252万（81.1%）"'
)
print("Modification 6: 线下 销售额|占比 format ensured.")

# ============================================================
# Modification 7: 线上销售 销售额|占比 format
# ============================================================
content = content.replace(
    '{id:"线上销售额",title:"销售额|占比",value:"2153万(18.9%)"',
    '{id:"线上销售额",title:"销售额|占比",value:"2153万（18.9%）"'
)
print("Modification 7: 线上 销售额|占比 format ensured.")

# ============================================================
# Modification 8: 未支付订单金额占比 - 环比同比颜色 (regex fix handles this)
# ============================================================
# Already has sub:"环比:+2.1pp 同比:+3.5pp" - regex now handles plain 环比/同比
print("Modification 8: 未支付订单金额占比 color (handled by regex fix).")

# ============================================================
# Modification 9: 未支付订单数占比 -> rename + color
# ============================================================
content = content.replace(
    '{id:"unpaidCountRate",title:"未支付订单数占比"',
    '{id:"unpaidCountRate",title:"未支付订单数占比"'
)
# If already correct, no change needed. Check if it has double "订单"
if 'title:"未支付订单订单数占比"' in content:
    content = content.replace('title:"未支付订单订单数占比"', 'title:"未支付订单数占比"')
print("Modification 9: 未支付订单数占比 name verified + color (handled by regex fix).")

# ============================================================
# Modifications 10 & 11: CS/PS 客单价环比同比 (already present, ensure color)
# ============================================================
# Already has "客单价环比" and "客单价同比" in sub, regex handles this
print("Modifications 10&11: CS/PS 客单价 color (already in sub, handled by regex).")

# ============================================================
# Modification 1: Add report jump links to each module
# ============================================================

# CSS for report jump links
report_link_css = """
    .report-jump-section { background: #f6f9fe; border-radius: 16px; padding: 16px 20px; margin-top: 24px; border: 1px solid #e5edf5; }
    .report-jump-title { font-size: 14px; font-weight: 700; color: #1e3c72; margin-bottom: 10px; border-left: 3px solid #2b5f8a; padding-left: 10px; }
    .report-jump-list { list-style: none; padding: 0; margin: 0; }
    .report-jump-list li { padding: 4px 0; font-size: 13px; color: #2c3f4f; line-height: 1.8; }
    .report-jump-list li a { color: #2b5f8a; text-decoration: underline; font-weight: 500; }
    .report-jump-list li a:hover { color: #1e3c72; }
    .report-jump-category { font-size: 13px; font-weight: 700; color: #5f6f80; margin-top: 10px; margin-bottom: 4px; padding-left: 8px; }
"""

content = content.replace(
    '@media (max-width: 1000px) { body { padding: 16px; } }',
    report_link_css + '\n    @media (max-width: 1000px) { body { padding: 16px; } }'
)

# 经营概览 jump links (before closing </div> of operationOverview card)
overview_jumps = """    <div class="report-jump-section">
        <div class="report-jump-title">报表跳转</div>
        <ul class="report-jump-list">
            <li>销售看板：<a href="https://elove.darryring.com/databoard/bi" target="_blank">https://elove.darryring.com/databoard/bi</a></li>
            <li>商品看板：<a href="https://elove.darryring.com/databoard/goodsboard?type=3" target="_blank">https://elove.darryring.com/databoard/goodsboard?type=3</a></li>
            <li>款式毛利率：<a href="https://finebi.darryring.com/webroot/decision#/?activeTab=490a763f-f827-445b-baed-19cacb49dce3" target="_blank">https://finebi.darryring.com/webroot/decision#/?activeTab=490a763f-f827-445b-baed-19cacb49dce3</a></li>
            <li>首复购分析看板（大中华区）：<a href="https://finebi.darryring.com/webroot/decision#/?activeTab=e1ad9666-76e7-4628-97dc-1187f13824db" target="_blank">https://finebi.darryring.com/webroot/decision#/?activeTab=e1ad9666-76e7-4628-97dc-1187f13824db</a></li>
            <li>首复购分析看板（欧美区）：<a href="https://finebi.darryring.com/webroot/decision#/?activeTab=f3d74453-529a-4108-a60b-6d74b6a6707b" target="_blank">https://finebi.darryring.com/webroot/decision#/?activeTab=f3d74453-529a-4108-a60b-6d74b6a6707b</a></li>
            <li>未支付订单漏斗报表（欧美区）</li>
        </ul>
    </div>
"""

# Insert before the closing </div> of operationOverview module
# The operationOverview card ends with: </div> followed by the conversionModule card
content = content.replace(
    '    <div class="card" id="conversionModule">',
    overview_jumps + '    <div class="card" id="conversionModule">'
)
print("Modification 1: 经营概览 report jump links added.")

# 流量转化情况 jump links (before closing </div> of conversionModule)
conversion_jumps = """    <div class="report-jump-section">
        <div class="report-jump-title">报表跳转</div>
        <ul class="report-jump-list">
            <li>全站点流量看板V3.0：<a href="https://finebi.darryring.com/webroot/decision#/?activeTab=ad1c62fd-d2a6-4c31-8298-861b1641d4f5" target="_blank">https://finebi.darryring.com/webroot/decision#/?activeTab=ad1c62fd-d2a6-4c31-8298-861b1641d4f5</a></li>
            <li>线上广告投放效果看板</li>
            <li>品牌内容营销分析报表</li>
            <li>红人营销分析报表</li>
            <li>SEM搜索营销分析报表</li>
            <li>线上转化漏斗分析报表</li>
            <li>线下门店客流与预约分析报表</li>
            <li>用户行为看板（大中华区）：<a href="https://finebi.darryring.com/webroot/decision#/?activeTab=ad944af6-3205-4d81-81fa-16d1c38573be" target="_blank">https://finebi.darryring.com/webroot/decision#/?activeTab=ad944af6-3205-4d81-81fa-16d1c38573be</a></li>
        </ul>
    </div>
"""

# Insert before the business structure card
content = content.replace(
    '    <div class="card">\n        <div class="card-header"><h3>',
    conversion_jumps + '    <div class="card">\n        <div class="card-header"><h3>'
)
# Try alternate pattern if the above doesn't match
if conversion_jumps not in content:
    content = content.replace(
        '    <div class="card">\n        <div class="card-header"><h3>',
        conversion_jumps + '    <div class="card">\n        <div class="card-header"><h3>'
    )
# Broader pattern
if '全站点流量看板V3.0' not in content:
    # Find the business structure card section
    biz_marker = '<h3>\U0001f3f7\ufe0f 业务结构'
    if biz_marker in content:
        content = content.replace(biz_marker, conversion_jumps + biz_marker)
    else:
        biz_marker2 = '业务结构 · 人店货客交叉分析'
        content = content.replace(biz_marker2, conversion_jumps + biz_marker2)
print("Modification 1: 流量转化情况 report jump links added.")

# 业务结构 jump links (before closing </div> of business structure card, grouped by 人店货客)
business_jumps = """    <div class="report-jump-section">
        <div class="report-jump-title">报表跳转</div>
        <div class="report-jump-category">货</div>
        <ul class="report-jump-list">
            <li>商品榜单：<a href="https://elove.darryring.com/databoard/goodsboard/rank" target="_blank">https://elove.darryring.com/databoard/goodsboard/rank</a></li>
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
            <li>零售销售报表：<a href="https://finebi.darryring.com/webroot/decision#/?activeTab=68edd970-8fc1-4523-9ca2-1843b46d61b2" target="_blank">https://finebi.darryring.com/webroot/decision#/?activeTab=68edd970-8fc1-4523-9ca2-1843b46d61b2</a></li>
            <li>单店模型分析</li>
        </ul>
        <div class="report-jump-category">人</div>
        <ul class="report-jump-list">
            <li>员工绩效与转化分析</li>
        </ul>
    </div>
"""

# Insert before the supply chain card (供应链交付)
biz_end_marker = '    <div class="card">\n        <div class="card-header"><h3>\U0001f69a 供应链交付</h3>'
if biz_end_marker not in content:
    biz_end_marker2 = '供应链交付'
    # Find the last occurrence of business structure before supply chain
    sc_idx = content.find('供应链交付')
    if sc_idx > 0:
        # Find the <div class="card"> before 供应链交付
        card_start = content.rfind('<div class="card">', 0, sc_idx)
        if card_start > 0 and '全站点流量看板V3.0' not in content[card_start:sc_idx]:
            content = content[:card_start] + business_jumps + content[card_start:]
else:
    content = content.replace(biz_end_marker, business_jumps + biz_end_marker)
print("Modification 1: 业务结构 report jump links added.")

# ============================================================
# Fix: Remove duplicate </script><script> and empty script tags
# ============================================================
# The original has </script></body></script> and <script></script> patterns
# Fix: remove the first empty </script><body></script> and keep the main script block
content = content.replace('</script>\n</body>\n</script>\n<script>', '</script>\n')
# Remove trailing </script> before </html>
content = content.replace('</script>\n</script>\n</html>', '</script>\n</html>')
# Remove the very first empty script tag
content = content.replace('<script>\n</script>\n<script>', '<script>')

# ============================================================
# Also fix 镶嵌销售额|占比 value format to full-width parens for consistency
# ============================================================
content = content.replace(
    'value:"10796万(94.71%)"',
    'value:"10796万（94.71%）"'
)

# ============================================================
# Final cleanup
# ============================================================
# Write output
with open(OUTPUT, 'w', encoding='utf-8') as f:
    f.write(content)

print(f"\nOutput written to: {OUTPUT}")
print(f"File size: {len(content)} bytes")

# Verify
with open(OUTPUT, 'r', encoding='utf-8') as f:
    output = f.read()

# Check CD exists
print(f"\nVerification:")
print(f"  const CD= exists: {'const CD=' in output}")
print(f"  allTab exists: {'allTab' in output}")
print(f"  chinaTab exists: {'chinaTab in output'}")
print(f"  europeTab exists: {'europeTab' in output}")
print(f"  Report jump sections: {output.count('report-jump-section')}")
print(f"  colorizeSub updated: {'环比|同比' in output}")
print(f"  非镶嵌 format: {'602.93万（5.29%）' in output}")
print(f"  复购 format: {'633万（5.55%）' in output}")
print(f"  Script tags balanced: {output.count('<script>') == output.count('</script>')}")
