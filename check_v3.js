// ========================= 经营数据 =========================
    const regionData = [
        {区域:"全渠道",销售额:"11405.1 (100%)",环比:"-3.40%",同比:"-13.81%",目标达成率:"81%",镶嵌保本达成率:"87.3%",镶嵌占比:"94.71%",镶嵌环比:"-0.22pp",镶嵌同比:"-3.34pp",复购占比:"5.55%",复购环比:"-0.51pp",复购同比:"-0.1pp"},
        {区域:"线上",销售额:"2153.3 (18.9%)",环比:"+17.5%",同比:"-6.6%",目标达成率:"81%",镶嵌保本达成率:"—",镶嵌占比:"—",镶嵌环比:"—",镶嵌同比:"—",复购占比:"—",复购环比:"—",复购同比:"—"},
        {区域:"电商平台",销售额:"1597.92 (13.1%)",环比:"+12%",同比:"-8%",目标达成率:"79%",镶嵌保本达成率:"—",镶嵌占比:"89%",镶嵌环比:"-1pp",镶嵌同比:"-5pp",复购占比:"6.1%",复购环比:"+0.2pp",复购同比:"-0.3pp"},
        {区域:"直播平台",销售额:"428.22 (3.5%)",环比:"+28%",同比:"+5%",目标达成率:"85%",镶嵌保本达成率:"—",镶嵌占比:"76%",镶嵌环比:"+2pp",镶嵌同比:"-3pp",复购占比:"4.2%",复购环比:"-0.1pp",复购同比:"-0.7pp"},
        {区域:"官方渠道",销售额:"127.15 (1%)",环比:"+5%",同比:"-2%",目标达成率:"88%",镶嵌保本达成率:"—",镶嵌占比:"92%",镶嵌环比:"+0.5pp",镶嵌同比:"-1pp",复购占比:"7.8%",复购环比:"+0.5pp",复购同比:"+1pp"},
        {区域:"线下",销售额:"9252.47 (81.1%)",环比:"-7.4%",同比:"-15.3%",目标达成率:"81%",镶嵌保本达成率:"90.1%",镶嵌占比:"95.2%",镶嵌环比:"-0.5pp",镶嵌同比:"-3.1pp",复购占比:"5.2%",复购环比:"-0.7pp",复购同比:"-0.2pp"},
        {区域:"华南区",销售额:"2621.18 (21.4%)",环比:"-5.2%",同比:"-12.0%",目标达成率:"78%",镶嵌保本达成率:"85%",镶嵌占比:"93.2%",镶嵌环比:"-1.2pp",镶嵌同比:"-4.1pp",复购占比:"4.9%",复购环比:"-0.8pp",复购同比:"-0.5pp"},
        {区域:"华北区",销售额:"2138.32 (17.5%)",环比:"-2.1%",同比:"-9.0%",目标达成率:"84%",镶嵌保本达成率:"89%",镶嵌占比:"94.1%",镶嵌环比:"-0.3pp",镶嵌同比:"-2.7pp",复购占比:"5.2%",复购环比:"-0.2pp",复购同比:"+0.1pp"},
        {区域:"西南区",销售额:"1575.03 (12.9%)",环比:"-4.0%",同比:"-14.0%",目标达成率:"79%",镶嵌保本达成率:"86%",镶嵌占比:"93.8%",镶嵌环比:"-0.6pp",镶嵌同比:"-3.5pp",复购占比:"5.0%",复购环比:"-0.3pp",复购同比:"-0.6pp"},
        {区域:"华东区",销售额:"1562.54 (13.7%)",环比:"-3.8%",同比:"-11.5%",目标达成率:"82%",镶嵌保本达成率:"88%",镶嵌占比:"94.5%",镶嵌环比:"-0.4pp",镶嵌同比:"-2.9pp",复购占比:"5.4%",复购环比:"-0.4pp",复购同比:"+0.1pp"},
        {区域:"欧美区",销售额:"600 (5.3%)",环比:"+10%",同比:"+5%",目标达成率:"75%",镶嵌保本达成率:"78%",镶嵌占比:"92%",镶嵌环比:"+0.5pp",镶嵌同比:"+1pp",复购占比:"4.2%",复购环比:"+0.3pp",复购同比:"+0.5pp"},
        {区域:"亚太区",销售额:"350 (3.1%)",环比:"+6%",同比:"+8%",目标达成率:"82%",镶嵌保本达成率:"85%",镶嵌占比:"94%",镶嵌环比:"-0.2pp",镶嵌同比:"-1pp",复购占比:"5.0%",复购环比:"+0.1pp",复购同比:"+0.3pp"},
        {区域:"新兴国家区",销售额:"80 (0.7%)",环比:"+15%",同比:"+25%",目标达成率:"70%",镶嵌保本达成率:"72%",镶嵌占比:"88%",镶嵌环比:"+1pp",镶嵌同比:"+2pp",复购占比:"3.8%",复购环比:"+0.5pp",复购同比:"+1pp"}
    ];
    // 业务结构 - 三级可展开数据
    const BED=[
{category:"求婚钻戒",sales:"8542.98万(70.14%)",qoq:"-7%",yoy:"-7%",contribution:"-10%",customers:"32110(70%)",avgPrice:"13000",skuCount:"30",np:"8%",apt:"12%",fp:"65%",expanded:false,children:[
{pr:"3万以下",sales:"1205万(10.5%)",qoq:"+5%",yoy:"+12%",contribution:"+2%",customers:"8530(18.6%)",avgPrice:"14140",skuCount:"8",np:"10%",apt:"8%",fp:"55%",expanded:false,children:[{ag:"18-25岁",sales:"362万",qoq:"+8%",yoy:"+15%",customers:"2560",avgPrice:"14140",np:"15%"},{ag:"26-30岁",sales:"482万",qoq:"+3%",yoy:"+10%",customers:"3410",avgPrice:"14134",np:"8%"},{ag:"31-35岁",sales:"361万",qoq:"+4%",yoy:"+11%",customers:"2560",avgPrice:"14102",np:"7%"}]},
{pr:"3-5万",sales:"4285万(37.4%)",qoq:"-12%",yoy:"-15%",contribution:"-10%",customers:"15280(33.3%)",avgPrice:"28050",skuCount:"15",np:"6%",apt:"15%",fp:"72%",expanded:false,children:[{ag:"18-25岁",sales:"429万",qoq:"-5%",yoy:"-8%",customers:"1530",avgPrice:"28039",np:"10%"},{ag:"26-30岁",sales:"1714万",qoq:"-14%",yoy:"-18%",customers:"6110",avgPrice:"28052",np:"5%"},{ag:"31-35岁",sales:"1500万",qoq:"-15%",yoy:"-16%",customers:"5350",avgPrice:"28037",np:"5%"},{ag:"35岁以上",sales:"642万",qoq:"-10%",yoy:"-12%",customers:"2290",avgPrice:"28035",np:"4%"}]},
{pr:"5-10万",sales:"2180万(18.9%)",qoq:"-2%",yoy:"-5%",contribution:"-2%",customers:"5840(12.8%)",avgPrice:"37330",skuCount:"5",np:"10%",apt:"10%",fp:"55%",expanded:false,children:[{ag:"26-30岁",sales:"436万",qoq:"-3%",yoy:"-6%",customers:"1170",avgPrice:"37265",np:"12%"},{ag:"31-35岁",sales:"872万",qoq:"-2%",yoy:"-4%",customers:"2340",avgPrice:"37350",np:"10%"},{ag:"35岁以上",sales:"872万",qoq:"-1%",yoy:"-5%",customers:"2330",avgPrice:"37425",np:"8%"}]},
{pr:"10万以上",sales:"873万(7.6%)",qoq:"+3%",yoy:"+5%",contribution:"+1%",customers:"2460(5.4%)",avgPrice:"35488",skuCount:"2",np:"5%",apt:"8%",fp:"40%",expanded:false,children:[{ag:"31-35岁",sales:"262万",qoq:"+2%",yoy:"+4%",customers:"740",avgPrice:"35405",np:"6%"},{ag:"35岁以上",sales:"611万",qoq:"+4%",yoy:"+5%",customers:"1720",avgPrice:"35523",np:"4%"}]}
]},
{category:"结婚对戒",sales:"2578.36万(21.17%)",qoq:"+3%",yoy:"+3%",contribution:"15%",customers:"13220(31%)",avgPrice:"8000",skuCount:"45",np:"20%",apt:"18%",fp:"45%",expanded:false,children:[
{pr:"1万以下",sales:"516万(4.5%)",qoq:"+5%",yoy:"+8%",contribution:"+2%",customers:"5300(11.6%)",avgPrice:"9736",skuCount:"20",np:"25%",apt:"12%",fp:"55%",expanded:false,children:[{ag:"18-25岁",sales:"155万",qoq:"+6%",yoy:"+10%",customers:"1590",avgPrice:"9748",np:"30%"},{ag:"26-30岁",sales:"206万",qoq:"+4%",yoy:"+7%",customers:"2120",avgPrice:"9717",np:"22%"},{ag:"31-35岁",sales:"155万",qoq:"+5%",yoy:"+7%",customers:"1590",avgPrice:"9748",np:"23%"}]},
{pr:"1-3万",sales:"1547万(12.7%)",qoq:"+2%",yoy:"+1%",contribution:"+8%",customers:"6610(14.5%)",avgPrice:"7681",skuCount:"20",np:"18%",apt:"22%",fp:"38%",expanded:false,children:[{ag:"26-30岁",sales:"619万",qoq:"+1%",yoy:"0%",customers:"2640",avgPrice:"7682",np:"20%"},{ag:"31-35岁",sales:"619万",qoq:"+2%",yoy:"+1%",customers:"2640",avgPrice:"7682",np:"16%"},{ag:"35岁以上",sales:"309万",qoq:"+3%",yoy:"+2%",customers:"1330",avgPrice:"7677",np:"18%"}]},
{pr:"3万以上",sales:"516万(3.9%)",qoq:"+3%",yoy:"+4%",contribution:"+5%",customers:"1310(2.9%)",avgPrice:"6656",skuCount:"5",np:"12%",apt:"20%",fp:"42%",expanded:false,children:[{ag:"31-35岁",sales:"258万",qoq:"+2%",yoy:"+3%",customers:"655",avgPrice:"6656",np:"14%"},{ag:"35岁以上",sales:"258万",qoq:"+4%",yoy:"+5%",customers:"655",avgPrice:"6656",np:"10%"}]}
]},
{category:"纪念日礼物",sales:"342.15万(2.8%)",qoq:"+5%",yoy:"+8%",contribution:"2%",customers:"2150(5%)",avgPrice:"1590",skuCount:"28",np:"18%",apt:"9%",fp:"55%",expanded:false,children:[]},
{category:"高级珠宝",sales:"286.22万(2.3%)",qoq:"-2%",yoy:"-4%",contribution:"-1%",customers:"890(2%)",avgPrice:"3215",skuCount:"12",np:"5%",apt:"25%",fp:"40%",expanded:false,children:[]},
{category:"婚嫁黄金",sales:"198.5万(1.6%)",qoq:"+12%",yoy:"+25%",contribution:"4%",customers:"1100(2.5%)",avgPrice:"1800",skuCount:"18",np:"30%",apt:"22%",fp:"62%",expanded:false,children:[]},
{category:"爱的礼物",sales:"154.3万(1.3%)",qoq:"+6%",yoy:"+11%",contribution:"1.5%",customers:"980(2.2%)",avgPrice:"1574",skuCount:"22",np:"28%",apt:"8%",fp:"70%",expanded:false,children:[]},
{category:"恋爱饰品",sales:"452.2万(3.7%)",qoq:"+28%",yoy:"+133%",contribution:"+22%",customers:"4150(9%)",avgPrice:"1050",skuCount:"120",np:"42%",apt:"6%",fp:"70%",expanded:false,children:[]}
];
    // 可展开业务结构表渲染
    function renderExpandableBusinessTable(){
        let tb=document.getElementById("businessTableBody");let h='';function yc(v){return v&&v.includes('+')?'positive-number':'negative-number';}
        BED.forEach((c,ci)=>{h+='<tr class="expand-row" onclick="toggleCat('+ci+')"><td><span class="expand-icon" id="icoC'+ci+'">&#9654;</span> '+c.category+'</td><td>'+c.sales+'</td><td class="'+yc(c.qoq)+'">'+c.qoq+'</td><td class="'+yc(c.yoy)+'">'+c.yoy+'</td><td>'+c.contribution+'</td><td>'+c.customers+'</td><td>'+c.avgPrice+'</td><td>'+c.skuCount+'</td><td>'+c.np+'</td><td>'+c.apt+'</td><td>'+c.fp+'</td></tr>';
        if(c.children)c.children.forEach((p,pi)=>{h+='<tr class="child-row collapsed-row" id="ch'+ci+'_'+pi+'"><td><span class="expand-icon" id="icoP'+ci+'_'+pi+'">&#9654;</span> '+p.pr+'</td><td>'+p.sales+'</td><td class="'+yc(p.qoq)+'">'+p.qoq+'</td><td class="'+yc(p.yoy)+'">'+p.yoy+'</td><td>'+p.contribution+'</td><td>'+p.customers+'</td><td>'+p.avgPrice+'</td><td>'+p.skuCount+'</td><td>'+p.np+'</td><td>'+p.apt+'</td><td>'+p.fp+'</td></tr>';
        if(p.children)p.children.forEach((a,ai)=>{h+='<tr class="grandchild-row collapsed-row" id="gc'+ci+'_'+pi+'_'+ai+'"><td>'+a.ag+'</td><td>'+a.sales+'</td><td class="'+yc(a.qoq)+'">'+a.qoq+'</td><td class="'+yc(a.yoy)+'">'+a.yoy+'</td><td>-</td><td>'+a.customers+'</td><td>'+a.avgPrice+'</td><td>-</td><td>'+a.np+'</td><td>-</td><td>-</td></tr>';});});});
        tb.innerHTML=h;
    }
    function toggleCat(ci){let c=BED[ci];c.expanded=!c.expanded;let ico=document.getElementById('icoC'+ci);ico.classList.toggle('expanded',c.expanded);ico.innerHTML=c.expanded?'&#9660;':'&#9654;';if(c.children)c.children.forEach((_,pi)=>{let r=document.getElementById('ch'+ci+'_'+pi);r.classList.toggle('collapsed-row',!c.expanded);});}
    function togglePrice(ci,pi){let p=BED[ci].children[pi];if(!p.children||!p.children.length)return;p.expanded=!p.expanded;let ico=document.getElementById('icoP'+ci+'_'+pi);if(ico){ico.classList.toggle('expanded',p.expanded);ico.innerHTML=p.expanded?'&#9660;':'&#9654;';}p.children.forEach((_,ai)=>{let r=document.getElementById('gc'+ci+'_'+pi+'_'+ai);r.classList.toggle('collapsed-row',!p.expanded);});}
    document.addEventListener('click',function(e){let tr=e.target.closest('.child-row');if(!tr)return;if(!tr.querySelector('.expand-icon'))return;let id=tr.id;if(!id||!id.startsWith('ch'))return;let parts=id.substring(2).split('_');if(parts.length>=2)togglePrice(parseInt(parts[0]),parseInt(parts[1]));});

    // 全渠道指标（const→let，支持渠道切换覆盖）
    let omniChannelMetrics = [
        {id:"销售额",title:"销售额",value:"1.14亿",sub:"环比:-3.4% 同比:-13.81%",type:"line",trendCurr:[12500,11800,11400,10800,11200,10900,10500,10200,10800,11200,11450,11400],trendLast:[13800,13200,12800,12400,12100,11800,11600,11400,11900,12300,12600,12900]},
        {id:"销售利润",title:"销售利润",value:"0.32亿",sub:"环比:-10% 同比:-12%",type:"line",trendCurr:[3600,3500,3400,3300,3250,3200,3180,3100,3050,3150,3200,3200],trendLast:[4100,4000,3900,3800,3700,3600,3550,3480,3420,3510,3580,3600]},
        {id:"目标完成率",title:"销售额目标完成率",value:"81%",sub:"销售时间进度:100%",timeProgress:100,type:"line",trendCurr:[78,79,80,81,80,82,81,80,81,81,81,81],trendLast:[85,86,84,85,84,86,85,84,82,83,84,84]},
        {id:"镶嵌销售占比",title:"镶嵌销售额|占比",value:"10796万（94.71%）",sub:"销售额环比:-3.6% 销售额同比:-14.2%<br>占比环比:-0.22pp 占比同比:-3.34pp",type:"stack",special:true},
        {id:"非镶嵌销售额",title:"非镶嵌销售额|占比",value:"602.93万（5.29%）",sub:"销售额环比:+15% 销售额同比:+133.8%<br>占比环比:+0.22pp 占比同比:+3.34pp",type:"line",trendCurr:[258,280,310,350,400,450,480,520,540,570,590,603],trendLast:[180,190,210,230,250,260,270,285,300,310,320,340]},
        {id:"复购销售占比",title:"复购销售额|占比",value:"633万（5.55%）",sub:"销售额环比:-8.2% 销售额同比:-14.5%<br>占比环比:-0.51pp 占比同比:-0.1pp",type:"line",trendCurr:[6.0,5.9,5.85,5.8,5.75,5.7,5.68,5.6,5.55,5.52,5.53,5.55],trendLast:[6.5,6.4,6.3,6.2,6.1,6.0,5.9,5.8,5.7,5.65,5.6,5.58]}
    ];

    // 线下指标
    let offlineMetrics = [
        {id:"线下销售额",title:"销售额|占比",value:"9252万（81.1%）",sub:"销售额环比:-7.4% 销售额同比:-15.3%<br>占比环比:-0.5pp 占比同比:-1.5pp",type:"line",trendCurr:[10900,10700,10500,10200,10000,9800,9600,9400,9300,9250,9200,9252],trendLast:[12800,12600,12300,12100,11800,11500,11200,10900,10700,10600,10500,10450]},
        {id:"offlineSalesTarget",title:"销售额目标完成率",value:"81%",sub:"销售时间进度:100%",timeProgress:100,type:"line",trendCurr:[78,79,80,81,80,82,81,80,81,81,81,81],trendLast:[85,86,84,85,84,86,85,84,82,83,84,84]},
        {id:"offlineBreakEven",title:"销售额保本达成率",value:"90.1%",sub:"销售时间进度:100%",timeProgress:100,type:"line",trendCurr:[86,87,88,89,89.5,90,90.1,90,90,90,90.1,90.1],trendLast:[93,93,93,92.5,92,91.5,91,91,90.5,90.5,90,90]},
        {id:"offlineInlayBreakEven",title:"镶嵌保本达成率",value:"87.31%",sub:"销售时间进度:100%",timeProgress:100,type:"line",trendCurr:[84,84.5,85,85.5,86,86.5,87,87,87,87.2,87.3,87.31],trendLast:[90,89.5,89,89,88.5,88.5,88,88,87.5,87.5,87.5,87.5]}
    ];

    // 线上指标
    let onlineMetrics = [
        {id:"线上销售额",title:"销售额|占比",value:"2153万（18.9%）",sub:"销售额环比:+17.5% 销售额同比:-6.6%<br>占比环比:+0.5pp 占比同比:+1.5pp",type:"line",trendCurr:[1900,1950,1980,2000,2050,2080,2100,2120,2130,2140,2145,2153],trendLast:[2100,2120,2130,2140,2150,2160,2170,2180,2190,2200,2210,2220]},
        {id:"线上目标",title:"销售额目标完成率",value:"81%",sub:"销售时间进度:100%",timeProgress:100,type:"line",trendCurr:[78,79,80,81,80,82,81,80,81,81,81,81],trendLast:[85,86,84,85,84,86,85,84,82,83,84,84]},
        {id:"unpaidAmtRate",title:"未支付订单金额占比",value:"65%",sub:"环比:+2.1pp 同比:+3.5pp",type:"line",trendCurr:[60,61,62,62.5,63,63.5,64,64,64.5,64.8,65,65],trendLast:[55,56,57,58,59,59.5,60,60.5,61,61,61.5,61.5]},
        {id:"unpaidCountRate",title:"未支付订单数占比",value:"58%",sub:"环比:+1.5pp 同比:+2.8pp",type:"line",trendCurr:[53,54,54.5,55,55.5,56,56.5,57,57,57.5,57.8,58],trendLast:[48,49,50,50.5,51,52,52.5,53,53.5,54,54.5,55.2]},
        {id:"csRatePrice",title:"CS金额占比|客单价",value:"35%（8,500元）",sub:"占比环比:+1.2pp 占比同比:+3.8pp<br>客单价环比:+5% 客单价同比:+8%",type:"line",trendCurr:[28,29,30,31,31.5,32,33,33.5,34,34.5,35,35],trendLast:[25,25.5,26,27,27.5,28,29,29.5,30,30.5,31,31.2]},
        {id:"psRatePrice",title:"PS金额占比|客单价",value:"42%（6,200元）",sub:"占比环比:-0.5pp 占比同比:+1.2pp<br>客单价环比:-3% 客单价同比:+2%",type:"line",trendCurr:[40,40.5,41,41,41.5,42,42,41.5,42,42,42,42],trendLast:[38,38.5,39,39.5,40,40,40.5,41,41,41,41,40.8]}
    ];

    const inlayStackData = { months: ['05月','06月','07月','08月','09月','10月','11月','12月','01月','02月','03月','04月'], inlaySales: [10800,10200,9800,9500,9300,9100,8900,8700,8600,8550,8500,8480], nonInlaySales: [258,280,310,350,400,450,480,520,540,570,590,603], inlayRatio: [97.7,97.3,96.9,96.4,95.9,95.3,94.9,94.4,94.1,93.8,93.5,93.4] };

    // ========================= 工具函数 =========================
    // KPI sub文字着色：环比/同比 正=红 负=绿
    function colorizeSub(text) {
        if (!text) return '';
        return text.replace(/(销售额环比|销售额同比|客单价环比|客单价同比|金额环比|金额同比|占比环比|占比同比|环比|同比)([:：]?\s*)([+-]?[\d.]+[%a-zA-Z]*)/g,
            (match, label, sep, value) => {
                if (value.startsWith('+')) return label + sep + '<span class="positive-number">' + value + '</span>';
                if (value.startsWith('-')) return label + sep + '<span class="negative-number">' + value + '</span>';
                return match;
            });
    }
    // 时间进度着色：达成率>时间进度→红（超前），≤→绿（落后）
    function formatTimeProgressSub(metric) {
        let numValue = parseFloat(metric.value);
        let tp = metric.timeProgress || 100;
        let cls = numValue > tp ? 'positive-number' : 'negative-number';
        return '销售时间进度:<span class="' + cls + '">' + tp + '%</span>';
    }

    function formatTrend(t){if(!t||t==='—')return'—';let pos=t.includes('+')||(!t.includes('-')&&parseFloat(t)>0);return `<span class="${pos?'positive-number':'negative-number'}">${t}</span>`;}

    function renderRegionTable(filteredChannel){
        let data = filteredChannel && filteredChannel !== '全部' ? regionData.filter(r => r.区域 === filteredChannel) : regionData;
        let html='';
        data.forEach(r=>{html+=`<tr class="clickable-row"><td>${r.区域}</td><td>${r.销售额}</td><td>${formatTrend(r.环比)}</td><td>${formatTrend(r.同比)}</td><td>${r.目标达成率}</td><td>${r.镶嵌保本达成率}</td><td>${r.镶嵌占比}</td><td>${formatTrend(r.镶嵌环比)}</td><td>${formatTrend(r.镶嵌同比)}</td><td>${r.复购占比}</td><td>${formatTrend(r.复购环比)}</td><td>${formatTrend(r.复购同比)}</td></tr>`;});
        document.getElementById("regionTableBody").innerHTML=html;
    }

    // ========================= 经营概览 KPI 渲染 =========================
    function renderKpiSub(metric) {
        if (metric.timeProgress !== undefined) {
            return formatTimeProgressSub(metric);
        }
        return colorizeSub(metric.sub);
    }

    function renderOperationKpis(){
        let container=document.getElementById("operationKpiContainer");
        let html=`<div class="kpi-category"><h4>📊 全渠道</h4><div class="kpi-grid" id="kpiGroup-omni"></div></div><div class="kpi-category"><h4>🏬 线下销售</h4><div class="kpi-grid" id="kpiGroup-offline"></div></div><div class="kpi-category"><h4>💻 线上销售</h4><div class="kpi-grid" id="kpiGroup-online"></div></div>`;
        container.innerHTML=html;
        let omniGrid=document.getElementById("kpiGroup-omni");
        omniGrid.innerHTML=omniChannelMetrics.map((m,idx)=>`<div class="kpi-card" data-metric="omni" data-idx="${idx}"><div class="kpi-title">${m.title}</div><div class="kpi-value">${m.value}</div><div class="kpi-sub">${renderKpiSub(m)}</div></div>`).join('');
        let offlineGrid=document.getElementById("kpiGroup-offline");
        offlineGrid.innerHTML=offlineMetrics.map((m,idx)=>`<div class="kpi-card" data-metric="offline" data-idx="${idx}"><div class="kpi-title">${m.title}</div><div class="kpi-value">${m.value}</div><div class="kpi-sub">${renderKpiSub(m)}</div></div>`).join('');
        let onlineGrid=document.getElementById("kpiGroup-online");
        onlineGrid.innerHTML=onlineMetrics.map((m,idx)=>`<div class="kpi-card" data-metric="online" data-idx="${idx}"><div class="kpi-title">${m.title}</div><div class="kpi-value">${m.value}</div><div class="kpi-sub">${renderKpiSub(m)}</div></div>`).join('');
        document.querySelectorAll('#kpiGroup-omni .kpi-card').forEach(card=>{card.addEventListener('click',()=>{let idx=card.getAttribute('data-idx'); let metric=omniChannelMetrics[idx]; if(metric.id==='镶嵌销售占比') showInlayStackChart(); else updateMainTrendLine(metric); document.getElementById('currentMetricLabel').innerText=metric.title;});});
        document.querySelectorAll('#kpiGroup-offline .kpi-card').forEach(card=>{card.addEventListener('click',()=>{let idx=card.getAttribute('data-idx'); let metric=offlineMetrics[idx]; if(metric.timeProgress!==undefined){updateMainTrendLine(metric);} else {updateMainTrendLine(metric);} document.getElementById('currentMetricLabel').innerText=metric.title;});});
        document.querySelectorAll('#kpiGroup-online .kpi-card').forEach(card=>{card.addEventListener('click',()=>{let idx=card.getAttribute('data-idx'); let metric=onlineMetrics[idx]; if(metric.timeProgress!==undefined){updateMainTrendLine(metric);} else {updateMainTrendLine(metric);} document.getElementById('currentMetricLabel').innerText=metric.title;});});
        updateMainTrendLine(omniChannelMetrics[0]);
    }
    let mainChart;function updateMainTrendLine(metric){if(mainChart)mainChart.dispose();mainChart=echarts.init(document.getElementById("mainTrendChart"));mainChart.setOption({tooltip:{trigger:'axis'},legend:{data:[metric.title+' (本年)', metric.title+' (去年同比)']},xAxis:{type:'category',data:['05月','06月','07月','08月','09月','10月','11月','12月','01月','02月','03月','04月']},yAxis:{type:'value'},series:[{name:metric.title+' (本年)',type:'line',data:metric.trendCurr,smooth:true},{name:metric.title+' (去年同比)',type:'line',data:metric.trendLast,lineStyle:{type:'dashed'}}]});}
    function showInlayStackChart(){if(mainChart)mainChart.dispose();mainChart=echarts.init(document.getElementById("mainTrendChart"));mainChart.setOption({tooltip:{trigger:'axis'},legend:{data:['镶嵌销售额','非镶嵌销售额','镶嵌销售占比(%)']},xAxis:{type:'category',data:inlayStackData.months},yAxis:[{type:'value',name:'销售额(万)'},{type:'value',name:'占比(%)'}],series:[{name:'镶嵌销售额',type:'bar',stack:'total',data:inlayStackData.inlaySales,barWidth:'40%'},{name:'非镶嵌销售额',type:'bar',stack:'total',data:inlayStackData.nonInlaySales},{name:'镶嵌销售占比(%)',type:'line',yAxisIndex:1,data:inlayStackData.inlayRatio,lineStyle:{color:'#e53e3e',width:3},symbol:'circle'}]});document.getElementById('currentMetricLabel').innerHTML='镶嵌销售占比分析 (镶嵌/非镶嵌销售额堆积柱状图 + 占比折线)';}

    // ========================= 经营概览渠道联动 =========================
    // 保存默认数据快照
    const defaultOmniData = JSON.parse(JSON.stringify(omniChannelMetrics));
    const defaultOfflineData = JSON.parse(JSON.stringify(offlineMetrics));
    const defaultOnlineData = JSON.parse(JSON.stringify(onlineMetrics));

    // 各渠道KPI覆盖值
    const channelKpiMap = {
        '大中华区零售': {
            '销售额': {value:"9252万", sub:"环比:-7.4% 同比:-15.3%"},
            '销售利润': {value:"2600万", sub:"环比:-8% 同比:-13%"},
            '目标完成率': {value:"81%", sub:"销售时间进度:100%", timeProgress:100},
            '镶嵌销售占比': {value:"8808万（95.2%）", sub:"销售额环比:-7.8% 销售额同比:-16.5%<br>占比环比:-0.5pp 占比同比:-3.1pp"},
            '非镶嵌销售额': {value:"444万（4.8%）", sub:"销售额环比:+10% 销售额同比:+80%<br>占比环比:+0.5pp 占比同比:+3.1pp"},
            '复购销售占比': {value:"481万（5.2%）", sub:"销售额环比:-8% 销售额同比:-15%<br>占比环比:-0.7pp 占比同比:-0.2pp"},
            '线下销售额': {value:"9252万（100%）", sub:"销售额环比:-7.4% 销售额同比:-15.3%<br>占比环比:0pp 占比同比:0pp"},
            'offlineSalesTarget': {value:"81%", sub:"销售时间进度:100%", timeProgress:100},
            'offlineBreakEven': {value:"90.1%", sub:"销售时间进度:100%", timeProgress:100},
            'offlineInlayBreakEven': {value:"87.31%", sub:"销售时间进度:100%", timeProgress:100}
        },
        '大中华区电商': {
            '销售额': {value:"2153万", sub:"环比:+17.5% 同比:-6.6%"},
            '销售利润': {value:"520万", sub:"环比:+15% 同比:-5%"},
            '目标完成率': {value:"81%", sub:"销售时间进度:100%", timeProgress:100},
            '镶嵌销售占比': {value:"1892万（87.8%）", sub:"销售额环比:+15% 销售额同比:-8%<br>占比环比:-0.8pp 占比同比:-2.5pp"},
            '非镶嵌销售额': {value:"261万（12.2%）", sub:"销售额环比:+20% 销售额同比:+50%<br>占比环比:+0.8pp 占比同比:+2.5pp"},
            '复购销售占比': {value:"125万（5.8%）", sub:"销售额环比:+18% 销售额同比:-3%<br>占比环比:+0.1pp 占比同比:-0.3pp"},
            '线下销售额': {value:"0万（0%）", sub:"—<br>占比环比:0pp 占比同比:0pp"},
            'offlineSalesTarget': {value:"—", sub:"销售时间进度:100%", timeProgress:100},
            'offlineBreakEven': {value:"—", sub:"销售时间进度:100%", timeProgress:100},
            'offlineInlayBreakEven': {value:"—", sub:"销售时间进度:100%", timeProgress:100}
        },
        '欧美区': {
            '销售额': {value:"600万", sub:"环比:+10% 同比:+5%"},
            '销售利润': {value:"180万", sub:"环比:+8% 同比:+3%"},
            '目标完成率': {value:"75%", sub:"销售时间进度:100%", timeProgress:100},
            '镶嵌销售占比': {value:"552万（92%）", sub:"销售额环比:+8% 销售额同比:+4%<br>占比环比:+0.5pp 占比同比:+1pp"},
            '非镶嵌销售额': {value:"48万（8%）", sub:"销售额环比:+12% 销售额同比:+20%<br>占比环比:-0.5pp 占比同比:-1pp"},
            '复购销售占比': {value:"25万（4.2%）", sub:"销售额环比:+12% 销售额同比:+8%<br>占比环比:+0.3pp 占比同比:+0.5pp"},
            '线下销售额': {value:"100万（16.7%）", sub:"销售额环比:+5% 销售额同比:-2%<br>占比环比:-1pp 占比同比:-2pp"},
            'offlineSalesTarget': {value:"72%", sub:"销售时间进度:100%", timeProgress:100},
            'offlineBreakEven': {value:"82%", sub:"销售时间进度:100%", timeProgress:100},
            'offlineInlayBreakEven': {value:"78%", sub:"销售时间进度:100%", timeProgress:100},
            '线上销售额': {value:"500万（83.3%）", sub:"销售额环比:+12% 销售额同比:+8%<br>占比环比:+1pp 占比同比:+2pp"},
            '线上目标': {value:"75%", sub:"销售时间进度:100%", timeProgress:100}
        },
        '亚太区': {
            '销售额': {value:"350万", sub:"环比:+6% 同比:+8%"},
            '销售利润': {value:"105万", sub:"环比:+5% 同比:+6%"},
            '目标完成率': {value:"82%", sub:"销售时间进度:100%", timeProgress:100},
            '镶嵌销售占比': {value:"329万（94%）", sub:"销售额环比:+5% 销售额同比:+7%<br>占比环比:-0.2pp 占比同比:-1pp"},
            '非镶嵌销售额': {value:"21万（6%）", sub:"销售额环比:+8% 销售额同比:+15%<br>占比环比:-0.2pp 占比同比:-1pp"},
            '复购销售占比': {value:"17.5万（5.0%）", sub:"销售额环比:+7% 销售额同比:+10%<br>占比环比:+0.1pp 占比同比:+0.3pp"},
            '线下销售额': {value:"200万（57.1%）", sub:"销售额环比:+4% 销售额同比:+5%<br>占比环比:-0.5pp 占比同比:-1pp"},
            'offlineSalesTarget': {value:"82%", sub:"销售时间进度:100%", timeProgress:100},
            'offlineBreakEven': {value:"88%", sub:"销售时间进度:100%", timeProgress:100},
            'offlineInlayBreakEven': {value:"85%", sub:"销售时间进度:100%", timeProgress:100},
            '线上销售额': {value:"150万（42.9%）", sub:"销售额环比:+10% 销售额同比:+12%<br>占比环比:+0.5pp 占比同比:+1pp"},
            '线上目标': {value:"82%", sub:"销售时间进度:100%", timeProgress:100}
        },
        '新兴国家区': {
            '销售额': {value:"80万", sub:"环比:+15% 同比:+25%"},
            '销售利润': {value:"20万", sub:"环比:+12% 同比:+20%"},
            '目标完成率': {value:"70%", sub:"销售时间进度:100%", timeProgress:100},
            '镶嵌销售占比': {value:"70.4万（88%）", sub:"销售额环比:+12% 销售额同比:+22%<br>占比环比:+1pp 占比同比:+2pp"},
            '非镶嵌销售额': {value:"9.6万（12%）", sub:"销售额环比:+18% 销售额同比:+50%<br>占比环比:+1pp 占比同比:+2pp"},
            '复购销售占比': {value:"3万（3.8%）", sub:"销售额环比:+20% 销售额同比:+35%<br>占比环比:+0.5pp 占比同比:+1pp"},
            '线下销售额': {value:"20万（25%）", sub:"销售额环比:+5% 销售额同比:+10%<br>占比环比:-0.5pp 占比同比:-1pp"},
            'offlineSalesTarget': {value:"70%", sub:"销售时间进度:100%", timeProgress:100},
            'offlineBreakEven': {value:"72%", sub:"销售时间进度:100%", timeProgress:100},
            'offlineInlayBreakEven': {value:"68%", sub:"销售时间进度:100%", timeProgress:100},
            '线上销售额': {value:"60万（75%）", sub:"销售额环比:+20% 销售额同比:+30%<br>占比环比:+0.5pp 占比同比:+1pp"},
            '线上目标': {value:"70%", sub:"销售时间进度:100%", timeProgress:100}
        }
    };

    function applyChannelOverrides(channelName) {
        let overrides = channelKpiMap[channelName];
        if (!overrides) {
            // 恢复默认
            omniChannelMetrics = JSON.parse(JSON.stringify(defaultOmniData));
            offlineMetrics = JSON.parse(JSON.stringify(defaultOfflineData));
            onlineMetrics = JSON.parse(JSON.stringify(defaultOnlineData));
            renderOperationKpis();
            renderRegionTable('全部');
            return;
        }
        omniChannelMetrics = defaultOmniData.map(m => {
            let o = overrides[m.id];
            return o ? {...m, value: o.value !== undefined ? o.value : m.value, sub: o.sub !== undefined ? o.sub : m.sub, timeProgress: o.timeProgress !== undefined ? o.timeProgress : m.timeProgress} : {...m};
        });
        offlineMetrics = defaultOfflineData.map(m => {
            let o = overrides[m.id];
            return o ? {...m, value: o.value !== undefined ? o.value : m.value, sub: o.sub !== undefined ? o.sub : m.sub, timeProgress: o.timeProgress !== undefined ? o.timeProgress : m.timeProgress} : {...m};
        });
        onlineMetrics = defaultOnlineData.map(m => {
            let o = overrides[m.id];
            return o ? {...m, value: o.value !== undefined ? o.value : m.value, sub: o.sub !== undefined ? o.sub : m.sub, timeProgress: o.timeProgress !== undefined ? o.timeProgress : m.timeProgress} : {...m};
        });
        renderOperationKpis();
        renderRegionTable(channelName);
    }

    function handleOverviewChannelChange() {
        let sel = document.getElementById("overviewChannelSelect");
        let selectedChannels = [];
        for (let i = 0; i < sel.options.length; i++) {
            if (sel.options[i].selected && sel.options[i].text !== "全部") {
                selectedChannels.push(sel.options[i].text);
            }
        }
        if (selectedChannels.length === 0) {
            applyChannelOverrides(null);
        } else {
            applyChannelOverrides(selectedChannels[0]);
        }
    }

    // ========== 流量转化情况：5个tab ==========
    let currentConvTab = 'allTab';
    const convMonths = ['05月','06月','07月','08月','09月','10月','11月','12月','01月','02月','03月','04月'];
    let convCharts = {};

    function disposeConvCharts() {
        Object.values(convCharts).forEach(c => { try { c.dispose(); } catch(e){} });
        convCharts = {};
    }

    // ---- 各tab数据（overall / offline / online 三层）----
    const CD = {
        allTab: {
            label: '全部',
            overall: {
                kpis: [
                    {title:'访问用户次数(UV)',value:'73.57万',sub:'环比-3.4% 同比-13.8%',curr:[85,83,80,78,76,74,73,72,73,73.5,73.6,73.57],last:[98,95,93,90,88,86,85,84,84,85,86,87]},
                    {title:'成交订单数',value:'1.78万',sub:'环比-5% 同比-12%',curr:[2.1,2.0,1.95,1.9,1.85,1.82,1.80,1.79,1.78,1.78,1.78,1.78],last:[2.4,2.3,2.2,2.15,2.1,2.05,2.0,1.98,1.95,1.92,1.9,1.88]},
                    {title:'支付转化率',value:'2.41%',sub:'环比-0.2pp 同比-0.5pp',curr:[2.8,2.7,2.6,2.55,2.5,2.48,2.45,2.42,2.41,2.4,2.4,2.41],last:[3.1,3.0,2.9,2.85,2.8,2.78,2.75,2.72,2.7,2.68,2.65,2.62]},
                    {title:'平均订单金额',value:'3280元',sub:'环比+2% 同比-1%',curr:[3100,3150,3180,3200,3220,3250,3260,3270,3275,3280,3280,3280],last:[3310,3320,3300,3280,3270,3260,3260,3255,3250,3245,3240,3230]},
                    {title:'平均订单商品数',value:'1.32件',sub:'环比+0.02件 同比-0.05件',curr:[1.25,1.26,1.27,1.28,1.29,1.30,1.31,1.31,1.32,1.32,1.32,1.32],last:[1.35,1.34,1.33,1.32,1.31,1.30,1.30,1.29,1.28,1.28,1.27,1.27]}
                ]
            },
            offline: {
                kpis: [
                    {title:'过店客流',value:'28.6万',sub:'环比-4% 同比-7%',curr:[30500,30000,29500,29200,29000,28800,28600,28500,28400,28400,28300,28600],last:[32000,31500,31000,30800,30600,30400,30300,30200,30100,30050,29900,29800]},
                    {title:'进店客流',value:'4.72万',sub:'环比-8% 同比-12%',curr:[5400,5300,5200,5100,5000,4900,4850,4780,4750,4720,4700,4720],last:[6100,6000,5900,5800,5700,5600,5550,5480,5420,5380,5350,5300]},
                    {title:'支付转化率',value:'8.2%',sub:'环比-0.3pp 同比-0.8pp',curr:[8.8,8.7,8.6,8.5,8.45,8.4,8.35,8.3,8.25,8.22,8.2,8.2],last:[9.0,8.9,8.85,8.8,8.75,8.7,8.65,8.6,8.55,8.5,8.45,8.4]},
                    {title:'预约到店数',value:'2320个',sub:'环比+5% 同比+8%',curr:[1900,1950,2000,2050,2100,2150,2200,2250,2280,2300,2320,2320],last:[1700,1750,1800,1850,1900,1950,1980,2020,2080,2120,2160,2180]},
                    {title:'预约到店率',value:'68.5%',sub:'环比+1.2pp 同比+5pp',curr:[62,63,63.5,64,64.5,65,65.5,66,66.5,67,68,68.5],last:[55,55.5,56,56.5,57,57.5,58,58.5,59,59.5,60,60.5]},
                    {title:'平均订单金额',value:'13,200元',sub:'环比-2% 同比-5%',curr:[14200,14000,13800,13600,13500,13400,13300,13250,13200,13200,13200,13200],last:[14800,14700,14500,14400,14300,14200,14100,14000,13900,13850,13800,13700]},
                    {title:'平均订单商品数',value:'1.25件',sub:'环比-0.03件 同比-0.08件',curr:[1.35,1.34,1.33,1.32,1.31,1.30,1.28,1.27,1.26,1.25,1.25,1.25],last:[1.40,1.39,1.38,1.37,1.36,1.35,1.34,1.33,1.32,1.31,1.30,1.33]}
                ],
                funnel: {steps:['过店客流','进店客流','加粉(企微)','成交客流'],curr:[286000,47200,21000,9500],last:[298000,53000,24000,10800]},
                funnelTrends: {
                    '进店率(进店/过店)':{curr:[17.7,17.67,17.63,17.47,17.24,17.01,16.96,16.77,16.73,16.62,16.61,16.5],last:[19.06,19.05,19.03,18.83,18.63,18.42,18.32,18.15,18.01,17.9,17.89,17.78]},
                    '加粉率(加粉/进店)':{curr:[42.0,41.5,41.0,40.8,40.5,40.2,40.0,39.8,39.5,39.2,39.0,44.5],last:[45.2,44.8,44.5,44.0,43.8,43.5,43.2,43.0,42.8,42.5,42.2,41.8]},
                    '成交率(成交/加粉)':{curr:[46.0,45.5,45.0,44.8,44.5,44.2,44.0,43.8,43.5,43.2,43.0,45.2],last:[48.0,47.5,47.0,46.8,46.5,46.2,46.0,45.8,45.5,45.2,45.0,44.8]}
                },
                detailRows:[
                    {region:'华南区',passingTraffic:'8.2万',passingYoY:'-5%',enteringTraffic:'1.23万',enteringYoY:'-12%',paymentRate:'7.9%',paymentRateYoY:'-0.4pp',appointmentCount:'620',appointmentYoY:'+3%',appointmentRate:'61.3%',appointmentRateYoY:'+2.1pp',avgOrderAmt:'12,800元',avgOrderAmtYoY:'-5%',avgItemCount:'1.22件',avgItemCountYoY:'-0.08',addFanCount:'5,350',addFanCountYoY:'-8%',enterRate:'15.0%',enterRateYoY:'-1.2pp',addFanRate:'43.5%',addFanRateYoY:'-1.5pp',dealRate:'45.8%',dealRateYoY:'-1.8pp'},
                    {region:'华北区',passingTraffic:'6.5万',passingYoY:'-2%',enteringTraffic:'1.18万',enteringYoY:'-3%',paymentRate:'8.4%',paymentRateYoY:'+0.1pp',appointmentCount:'510',appointmentYoY:'+5%',appointmentRate:'66.7%',appointmentRateYoY:'+1.5pp',avgOrderAmt:'13,500元',avgOrderAmtYoY:'-3%',avgItemCount:'1.26件',avgItemCountYoY:'-0.06',addFanCount:'5,200',addFanCountYoY:'-2%',enterRate:'18.15%',enterRateYoY:'-0.3pp',addFanRate:'44.1%',addFanRateYoY:'-0.8pp',dealRate:'48.2%',dealRateYoY:'-0.5pp'},
                    {region:'西南区',passingTraffic:'5.1万',passingYoY:'-7%',enteringTraffic:'0.85万',enteringYoY:'-14%',paymentRate:'8.0%',paymentRateYoY:'-0.2pp',appointmentCount:'340',appointmentYoY:'+2%',appointmentRate:'64.1%',appointmentRateYoY:'+1.0pp',avgOrderAmt:'12,500元',avgOrderAmtYoY:'-6%',avgItemCount:'1.20件',avgItemCountYoY:'-0.10',addFanCount:'3,650',addFanCountYoY:'-10%',enterRate:'16.67%',enterRateYoY:'-0.8pp',addFanRate:'42.9%',addFanRateYoY:'-2.0pp',dealRate:'43.5%',dealRateYoY:'-2.2pp'},
                    {region:'华东区',passingTraffic:'4.9万',passingYoY:'-4%',enteringTraffic:'0.82万',enteringYoY:'-8%',paymentRate:'8.5%',paymentRateYoY:'+0.2pp',appointmentCount:'430',appointmentYoY:'+6%',appointmentRate:'68.6%',appointmentRateYoY:'+2.0pp',avgOrderAmt:'14,200元',avgOrderAmtYoY:'-2%',avgItemCount:'1.30件',avgItemCountYoY:'-0.05',addFanCount:'3,750',addFanCountYoY:'-5%',enterRate:'16.73%',enterRateYoY:'-0.5pp',addFanRate:'45.7%',addFanRateYoY:'-0.3pp',dealRate:'49.3%',dealRateYoY:'+0.2pp'},
                    {region:'亚太区(海外)',passingTraffic:'2.3万',passingYoY:'+3%',enteringTraffic:'0.42万',enteringYoY:'+1%',paymentRate:'7.2%',paymentRateYoY:'-0.3pp',appointmentCount:'200',appointmentYoY:'+8%',appointmentRate:'71.0%',appointmentRateYoY:'+3.0pp',avgOrderAmt:'11,800元',avgOrderAmtYoY:'-8%',avgItemCount:'1.15件',avgItemCountYoY:'-0.12',addFanCount:'1,850',addFanCountYoY:'+2%',enterRate:'18.26%',enterRateYoY:'+0.2pp',addFanRate:'44.0%',addFanRateYoY:'+0.5pp',dealRate:'42.5%',dealRateYoY:'-3.0pp'},
                    {region:'欧美区',passingTraffic:'1.6万',passingYoY:'-9%',enteringTraffic:'0.22万',enteringYoY:'-15%',paymentRate:'6.5%',paymentRateYoY:'-0.6pp',appointmentCount:'120',appointmentYoY:'-5%',appointmentRate:'65.0%',appointmentRateYoY:'+0.8pp',avgOrderAmt:'10,500元',avgOrderAmtYoY:'-10%',avgItemCount:'1.12件',avgItemCountYoY:'-0.15',addFanCount:'950',addFanCountYoY:'-12%',enterRate:'13.75%',enterRateYoY:'-0.9pp',addFanRate:'43.2%',addFanRateYoY:'-1.8pp',dealRate:'38.5%',dealRateYoY:'-3.5pp'}
                ]
            },
            online: {
                kpis: [
                    {title:'PV',value:'420.49万',sub:'环比-3.4% 同比-13.8%',curr:[450,430,420,415,410,408,405,402,420,418,419,420],last:[500,485,470,460,455,448,445,442,460,465,470,480]},
                    {title:'UV',value:'73.57万',sub:'环比-3.4% 同比-13.8%',curr:[85,83,80,78,76,74,73,72,73,73.5,73.6,73.57],last:[98,95,93,90,88,86,85,84,84,85,86,87]},
                    {title:'支付转化率',value:'2.41%',sub:'环比-0.2pp 同比-0.5pp',curr:[2.8,2.7,2.6,2.55,2.5,2.48,2.45,2.42,2.41,2.4,2.4,2.41],last:[3.1,3.0,2.9,2.85,2.8,2.78,2.75,2.72,2.7,2.68,2.65,2.62]},
                    {title:'平均订单金额',value:'3280元',sub:'环比+2% 同比-1%',curr:[3100,3150,3180,3200,3220,3250,3260,3270,3275,3280,3280,3280],last:[3310,3320,3300,3280,3270,3260,3260,3255,3250,3245,3240,3230]},
                    {title:'平均订单商品数',value:'1.32件',sub:'环比+0.02件 同比-0.05件',curr:[1.25,1.26,1.27,1.28,1.29,1.30,1.31,1.31,1.32,1.32,1.32,1.32],last:[1.35,1.34,1.33,1.32,1.31,1.30,1.30,1.29,1.28,1.28,1.27,1.27]},
                    {title:'平均访问时长',value:'102s',sub:'环比-2s 同比-5s',curr:[110,108,107,105,104,103,102,102,101,102,102,102],last:[115,114,112,111,110,109,108,108,107,107,107,107]}
                ],
                funnel: {
                    steps:['访问UV','查看商品','加购','发起结账','支付信息','购买','上传ID','上传人脸'],
                    curr:[735700,382900,95200,38600,29800,17780,14200,11500],
                    last:[853000,441000,115000,46000,35200,21500,17200,14000]
                },
                funnelTrends: {
                    'UV→查看商品转化率%':{curr:[51,51.5,52,52.3,52.5,52.8,52,52.1,52.1,52.0,52.0,52.0],last:[53,53.2,53.5,53.8,54,54.2,54,53.8,53.5,53.2,53,52.8]},
                    '查看→加购转化率%':{curr:[24.8,25.0,25.2,25.0,24.8,24.6,24.5,24.3,24.2,24.2,24.2,24.2],last:[26.1,26.0,25.8,25.6,25.5,25.3,25.0,24.9,24.8,24.8,24.7,24.7]},
                    '加购→发起结账转化率%':{curr:[40.5,40.8,41.0,40.8,40.5,40.3,40.2,40.5,40.5,40.5,40.5,40.5],last:[42.0,41.8,41.5,41.3,41.0,40.8,40.6,40.5,40.4,40.3,40.3,40.2]},
                    '结账→支付信息转化率%':{curr:[77.2,77.0,76.8,76.5,76.3,76.1,76.0,77.2,77.2,77.2,77.2,77.2],last:[78.5,78.3,78.0,77.8,77.5,77.2,77.0,76.8,76.7,76.6,76.5,76.5]},
                    '支付信息→购买转化率%':{curr:[59.5,59.8,60.0,59.8,59.5,59.2,59.0,59.6,59.6,59.6,59.5,59.5],last:[61.0,60.8,60.5,60.3,60.0,59.8,59.6,59.5,59.4,59.3,59.2,59.2]},
                    '购买→上传ID转化率%':{curr:[79.8,80.0,80.2,80.0,79.8,79.6,79.5,79.9,79.9,79.9,79.9,79.9],last:[81.0,80.8,80.5,80.3,80.0,79.8,79.6,79.5,79.4,79.3,79.3,79.2]},
                    'ID→上传人脸转化率%':{curr:[81.0,81.2,81.5,81.2,81.0,80.8,80.5,81.0,81.0,81.0,81.0,81.0],last:[82.0,81.8,81.5,81.3,81.0,80.8,80.6,80.5,80.4,80.3,80.2,80.2]}
                },
                detailRows: [
                    {channel:'电商平台',pv:'158.2万',pvYoY:'-8%',uv:'28.5万',uvYoY:'-7%',paymentRate:'2.8%',paymentRateYoY:'-0.3pp',avgAmount:'2950元',avgAmountYoY:'-2%',avgItems:'1.18件',avgItemsYoY:'-0.02',avgDuration:'98s',avgDurationYoY:'-4s',marketingCost:'310万',contentPublish:'18'},
                    {channel:'海外官方渠道',pv:'42.5万',pvYoY:'+5%',uv:'7.8万',uvYoY:'+3%',paymentRate:'2.2%',paymentRateYoY:'-0.1pp',avgAmount:'4120元',avgAmountYoY:'+4%',avgItems:'1.25件',avgItemsYoY:'+0.03',avgDuration:'112s',avgDurationYoY:'+2s',marketingCost:'95万',contentPublish:'6'},
                    {channel:'直播平台',pv:'86.3万',pvYoY:'+12%',uv:'15.2万',uvYoY:'+10%',paymentRate:'1.9%',paymentRateYoY:'-0.4pp',avgAmount:'1890元',avgAmountYoY:'-5%',avgItems:'1.05件',avgItemsYoY:'-0.05',avgDuration:'82s',avgDurationYoY:'-6s',marketingCost:'220万',contentPublish:'9'},
                    {channel:'官方渠道',pv:'31.6万',pvYoY:'-2%',uv:'5.9万',uvYoY:'-1%',paymentRate:'3.1%',paymentRateYoY:'+0.2pp',avgAmount:'5680元',avgAmountYoY:'+3%',avgItems:'1.32件',avgItemsYoY:'+0.02',avgDuration:'128s',avgDurationYoY:'+5s',marketingCost:'42万',contentPublish:'5'},
                    {channel:'内容平台',pv:'68.4万',pvYoY:'+25%',uv:'12.1万',uvYoY:'+22%',paymentRate:'2.5%',paymentRateYoY:'-0.1pp',avgAmount:'2050元',avgAmountYoY:'+1%',avgItems:'1.10件',avgItemsYoY:'+0.01',avgDuration:'105s',avgDurationYoY:'+3s',marketingCost:'88万',contentPublish:'24'},
                    {channel:'其它平台',pv:'24.7万',pvYoY:'-10%',uv:'4.2万',uvYoY:'-9%',paymentRate:'2.0%',paymentRateYoY:'-0.2pp',avgAmount:'1780元',avgAmountYoY:'-3%',avgItems:'1.02件',avgItemsYoY:'-0.03',avgDuration:'90s',avgDurationYoY:'-2s',marketingCost:'18万',contentPublish:'3'},
                    {channel:'亚太官网',pv:'18.2万',pvYoY:'+15%',uv:'3.5万',uvYoY:'+12%',paymentRate:'3.3%',paymentRateYoY:'+0.4pp',avgAmount:'4890元',avgAmountYoY:'+6%',avgItems:'1.28件',avgItemsYoY:'+0.04',avgDuration:'135s',avgDurationYoY:'+8s',marketingCost:'15万',contentPublish:'4'},
                    {channel:'新兴国家官网',pv:'9.8万',pvYoY:'+30%',uv:'1.9万',uvYoY:'+28%',paymentRate:'1.7%',paymentRateYoY:'-0.3pp',avgAmount:'1320元',avgAmountYoY:'-2%',avgItems:'1.01件',avgItemsYoY:'-0.01',avgDuration:'76s',avgDurationYoY:'-1s',marketingCost:'8万',contentPublish:'2'},
                    {channel:'香港官网',pv:'12.5万',pvYoY:'-5%',uv:'2.3万',uvYoY:'-4%',paymentRate:'2.9%',paymentRateYoY:'+0.1pp',avgAmount:'5230元',avgAmountYoY:'+2%',avgItems:'1.30件',avgItemsYoY:'+0.01',avgDuration:'142s',avgDurationYoY:'+4s',marketingCost:'10万',contentPublish:'3'}
                ]
            }
        },
        chinaTab: {
            label: '大中华区',
            overall: { kpis:[
                {title:'访问用户次数(UV)',value:'55.2万',sub:'环比-4% 同比-15%',curr:[65,63,61,60,58,57,56,55.5,55.3,55.2,55.1,55.2],last:[75,73,71,70,68,67,66,65,64,63.5,63,62.5]},
                {title:'成交订单数',value:'1.35万',sub:'环比-5.6% 同比-14%',curr:[1.6,1.55,1.5,1.45,1.42,1.40,1.38,1.36,1.35,1.35,1.35,1.35],last:[1.82,1.78,1.75,1.7,1.65,1.6,1.58,1.56,1.55,1.54,1.54,1.53]},
                {title:'支付转化率',value:'2.45%',sub:'环比-0.2pp 同比-0.6pp',curr:[2.9,2.8,2.7,2.65,2.6,2.55,2.5,2.47,2.45,2.44,2.44,2.45],last:[3.2,3.1,3.0,2.95,2.9,2.85,2.8,2.77,2.75,2.73,2.71,2.7]},
                {title:'平均订单金额',value:'3350元',sub:'环比+1.5% 同比-2%',curr:[3200,3250,3280,3300,3320,3340,3350,3350,3350,3350,3350,3350],last:[3420,3410,3400,3380,3370,3360,3360,3355,3350,3345,3342,3340]},
                {title:'平均订单商品数',value:'1.30件',sub:'环比+0.01件 同比-0.06件',curr:[1.22,1.23,1.24,1.25,1.26,1.27,1.28,1.29,1.30,1.30,1.30,1.30],last:[1.38,1.37,1.36,1.35,1.34,1.33,1.32,1.32,1.31,1.30,1.30,1.30]}
            ]},
            offline: {
                kpis:[
                    {title:'过店客流',value:'24.8万',sub:'环比-3.5% 同比-8%',curr:[27000,26500,26000,25800,25500,25200,25000,24900,24800,24800,24700,24800],last:[28500,28000,27500,27200,27000,26800,26600,26500,26400,26350,26200,26100]},
                    {title:'进店客流',value:'4.1万',sub:'环比-7% 同比-13%',curr:[4800,4700,4600,4500,4400,4350,4300,4250,4200,4150,4120,4100],last:[5400,5300,5200,5100,5000,4900,4850,4780,4750,4720,4700,4720]},
                    {title:'支付转化率',value:'8.4%',sub:'环比-0.2pp 同比-0.5pp',curr:[9.0,8.9,8.8,8.7,8.65,8.6,8.55,8.5,8.45,8.42,8.4,8.4],last:[9.5,9.4,9.35,9.3,9.25,9.2,9.15,9.1,9.05,9.0,8.95,8.9]},
                    {title:'预约到店数',value:'1950个',sub:'环比+4% 同比+6%',curr:[1680,1720,1760,1800,1840,1870,1900,1920,1940,1950,1950,1950],last:[1500,1550,1580,1620,1660,1700,1720,1750,1800,1820,1860,1880]},
                    {title:'平均订单金额',value:'13,800元',sub:'环比-1.5% 同比-4%',curr:[15000,14800,14600,14400,14300,14200,14100,14050,13900,13850,13820,13800],last:[16000,15800,15600,15400,15300,15200,15100,15000,14900,14850,14800,14750]},
                    {title:'平均订单商品数',value:'1.28件',sub:'环比-0.02件 同比-0.07件',curr:[1.38,1.37,1.36,1.35,1.34,1.33,1.32,1.31,1.30,1.29,1.28,1.28],last:[1.42,1.41,1.40,1.39,1.38,1.37,1.36,1.35,1.34,1.33,1.32,1.32]}
                ],
                funnel:{steps:['过店客流','进店客流','加粉(企微)','成交客流'],curr:[248000,41000,18200,8100],last:[261000,47200,21000,9500]},
                funnelTrends:{
                    '进店率(进店/过店)':{curr:[16.5,16.5,16.5,16.5,16.4,16.4,16.4,16.3,16.3,16.2,16.2,16.1],last:[18.0,18.0,17.9,17.9,17.8,17.7,17.7,17.6,17.5,17.5,17.4,17.4]},
                    '加粉率(加粉/进店)':{curr:[44.0,43.8,43.5,43.3,43.0,42.8,42.5,42.3,42.0,41.8,41.5,44.4],last:[46.5,46.2,45.9,45.7,45.5,45.3,45.0,44.8,44.5,44.3,44.0,43.8]},
                    '成交率(成交/加粉)':{curr:[44.5,44.3,44.0,43.8,43.5,43.3,43.0,42.8,42.5,42.3,42.0,44.5],last:[46.0,45.8,45.5,45.3,45.0,44.8,44.5,44.3,44.0,43.8,43.5,43.2]}
                },
                detailRows:[
                    {region:'华南区',passingTraffic:'8.2万',passingYoY:'-5%',enteringTraffic:'1.23万',enteringYoY:'-12%',paymentRate:'7.9%',paymentRateYoY:'-0.4pp',appointmentCount:'620',appointmentYoY:'+3%',appointmentRate:'61.3%',appointmentRateYoY:'+2.1pp',avgOrderAmt:'12,800元',avgOrderAmtYoY:'-5%',avgItemCount:'1.22件',avgItemCountYoY:'-0.08',addFanCount:'5,350',addFanCountYoY:'-8%',enterRate:'15.0%',enterRateYoY:'-1.2pp',addFanRate:'43.5%',addFanRateYoY:'-1.5pp',dealRate:'45.8%',dealRateYoY:'-1.8pp'},
                    {region:'华北区',passingTraffic:'6.5万',passingYoY:'-2%',enteringTraffic:'1.18万',enteringYoY:'-3%',paymentRate:'8.4%',paymentRateYoY:'+0.1pp',appointmentCount:'510',appointmentYoY:'+5%',appointmentRate:'66.7%',appointmentRateYoY:'+1.5pp',avgOrderAmt:'13,500元',avgOrderAmtYoY:'-3%',avgItemCount:'1.26件',avgItemCountYoY:'-0.06',addFanCount:'5,200',addFanCountYoY:'-2%',enterRate:'18.15%',enterRateYoY:'-0.3pp',addFanRate:'44.1%',addFanRateYoY:'-0.8pp',dealRate:'48.2%',dealRateYoY:'-0.5pp'},
                    {region:'西南区',passingTraffic:'5.1万',passingYoY:'-7%',enteringTraffic:'0.85万',enteringYoY:'-14%',paymentRate:'8.0%',paymentRateYoY:'-0.2pp',appointmentCount:'340',appointmentYoY:'+2%',appointmentRate:'64.1%',appointmentRateYoY:'+1.0pp',avgOrderAmt:'12,500元',avgOrderAmtYoY:'-6%',avgItemCount:'1.20件',avgItemCountYoY:'-0.10',addFanCount:'3,650',addFanCountYoY:'-10%',enterRate:'16.67%',enterRateYoY:'-0.8pp',addFanRate:'42.9%',addFanRateYoY:'-2.0pp',dealRate:'43.5%',dealRateYoY:'-2.2pp'},
                    {region:'华东区',passingTraffic:'4.9万',passingYoY:'-4%',enteringTraffic:'0.82万',enteringYoY:'-8%',paymentRate:'8.5%',paymentRateYoY:'+0.2pp',appointmentCount:'430',appointmentYoY:'+6%',appointmentRate:'68.6%',appointmentRateYoY:'+2.0pp',avgOrderAmt:'14,200元',avgOrderAmtYoY:'-2%',avgItemCount:'1.30件',avgItemCountYoY:'-0.05',addFanCount:'3,750',addFanCountYoY:'-5%',enterRate:'16.73%',enterRateYoY:'-0.5pp',addFanRate:'45.7%',addFanRateYoY:'-0.3pp',dealRate:'49.3%',dealRateYoY:'+0.2pp'}
                ]
            },
            online: {
                kpis:[
                    {title:'PV',value:'295.3万',sub:'环比-5% 同比-16%',curr:[335,325,320,315,310,308,305,302,300,298,296,295],last:[380,370,365,360,355,350,348,345,342,340,338,336]},
                    {title:'UV',value:'55.2万',sub:'环比-4% 同比-15%',curr:[65,63,61,60,58,57,56,55.5,55.3,55.2,55.1,55.2],last:[75,73,71,70,68,67,66,65,64,63.5,63,62.5]},
                    {title:'支付转化率',value:'2.45%',sub:'环比-0.2pp 同比-0.6pp',curr:[2.9,2.8,2.7,2.65,2.6,2.55,2.5,2.47,2.45,2.44,2.44,2.45],last:[3.2,3.1,3.0,2.95,2.9,2.85,2.8,2.77,2.75,2.73,2.71,2.7]},
                    {title:'平均订单金额',value:'3350元',sub:'环比+1.5% 同比-2%',curr:[3200,3250,3280,3300,3320,3340,3350,3350,3350,3350,3350,3350],last:[3420,3410,3400,3380,3370,3360,3360,3355,3350,3345,3342,3340]},
                    {title:'平均订单商品数',value:'1.30件',sub:'环比+0.01件 同比-0.06件',curr:[1.22,1.23,1.24,1.25,1.26,1.27,1.28,1.29,1.30,1.30,1.30,1.30],last:[1.38,1.37,1.36,1.35,1.34,1.33,1.32,1.32,1.31,1.30,1.30,1.30]},
                    {title:'平均访问时长',value:'105s',sub:'环比-1.5s 同比-4s',curr:[112,111,110,109,108,107,106,106,105,105,105,105],last:[116,115,114,113,112,111,110,109,109,108,108,107]}
                ],
                funnel:{steps:['访问UV','查看商品','加购','发起结账','支付信息','购买','上传ID','上传人脸'],curr:[552000,290000,72000,29200,22600,13500,10800,8750],last:[652000,338000,87000,35200,27100,16300,13000,10500]},
                funnelTrends:{
                    'UV→查看商品转化率%':{curr:[52.5,52.5,52.5,52.4,52.3,52.2,52.0,52.1,52.2,52.2,52.2,52.5],last:[54.0,53.8,53.5,53.3,53.0,52.8,52.5,52.3,52.1,52.0,51.9,51.8]},
                    '查看→加购转化率%':{curr:[24.8,25.0,25.0,24.9,24.8,24.7,24.6,24.6,24.5,24.5,24.5,24.8],last:[25.8,25.7,25.5,25.3,25.2,25.0,24.9,24.8,24.7,24.7,24.6,24.6]},
                    '加购→发起结账转化率%':{curr:[40.5,40.5,40.5,40.5,40.4,40.3,40.2,40.5,40.5,40.5,40.5,40.6],last:[41.8,41.6,41.5,41.3,41.0,40.8,40.6,40.5,40.4,40.3,40.3,40.2]},
                    '结账→支付信息转化率%':{curr:[77.4,77.2,77.0,76.8,76.6,76.4,76.2,77.4,77.4,77.4,77.4,77.4],last:[78.8,78.6,78.3,78.1,77.8,77.5,77.3,77.1,77.0,76.9,76.8,76.7]},
                    '支付信息→购买转化率%':{curr:[59.7,60.0,60.0,59.8,59.6,59.4,59.2,59.8,59.8,59.8,59.7,59.8],last:[61.2,61.0,60.8,60.5,60.2,60.0,59.8,59.7,59.6,59.5,59.4,59.4]},
                    '购买→上传ID转化率%':{curr:[80.0,80.2,80.2,80.0,79.8,79.6,79.5,80.0,80.0,80.0,80.0,80.0],last:[81.5,81.3,81.0,80.8,80.5,80.3,80.0,79.9,79.8,79.7,79.6,79.6]},
                    'ID→上传人脸转化率%':{curr:[81.0,81.2,81.2,81.0,80.8,80.6,80.4,81.0,81.0,81.0,81.0,81.0],last:[82.2,82.0,81.8,81.5,81.3,81.0,80.8,80.7,80.6,80.5,80.4,80.4]}
                },
                detailRows:[
                    {channel:'电商平台',pv:'158.2万',pvYoY:'-8%',uv:'28.5万',uvYoY:'-7%',paymentRate:'2.8%',paymentRateYoY:'-0.3pp',avgAmount:'2950元',avgAmountYoY:'-2%',avgItems:'1.18件',avgItemsYoY:'-0.02',avgDuration:'98s',avgDurationYoY:'-4s',marketingCost:'310万',contentPublish:'18'},
                    {channel:'直播平台',pv:'86.3万',pvYoY:'+12%',uv:'15.2万',uvYoY:'+10%',paymentRate:'1.9%',paymentRateYoY:'-0.4pp',avgAmount:'1890元',avgAmountYoY:'-5%',avgItems:'1.05件',avgItemsYoY:'-0.05',avgDuration:'82s',avgDurationYoY:'-6s',marketingCost:'220万',contentPublish:'9'},
                    {channel:'官方渠道',pv:'31.6万',pvYoY:'-2%',uv:'5.9万',uvYoY:'-1%',paymentRate:'3.1%',paymentRateYoY:'+0.2pp',avgAmount:'5680元',avgAmountYoY:'+3%',avgItems:'1.32件',avgItemsYoY:'+0.02',avgDuration:'128s',avgDurationYoY:'+5s',marketingCost:'42万',contentPublish:'5'},
                    {channel:'内容平台',pv:'68.4万',pvYoY:'+25%',uv:'12.1万',uvYoY:'+22%',paymentRate:'2.5%',paymentRateYoY:'-0.1pp',avgAmount:'2050元',avgAmountYoY:'+1%',avgItems:'1.10件',avgItemsYoY:'+0.01',avgDuration:'105s',avgDurationYoY:'+3s',marketingCost:'88万',contentPublish:'24'}
                ]
            }
        },
        europeTab: {
            label: '欧美区',
            overall: { kpis:[
                {title:'访问用户次数(UV)',value:'9.8万',sub:'环比+5% 同比+12%',curr:[8.5,8.8,9.0,9.2,9.4,9.5,9.6,9.7,9.8,9.8,9.8,9.8],last:[8.0,8.2,8.4,8.6,8.8,9.0,9.1,9.2,9.3,9.4,9.5,9.6]},
                {title:'成交订单数',value:'0.22万',sub:'环比+8% 同比+15%',curr:[0.18,0.19,0.19,0.20,0.20,0.21,0.21,0.21,0.22,0.22,0.22,0.22],last:[0.17,0.17,0.18,0.18,0.19,0.19,0.19,0.19,0.20,0.20,0.20,0.20]},
                {title:'支付转化率',value:'2.24%',sub:'环比+0.1pp 同比+0.2pp',curr:[2.0,2.05,2.1,2.12,2.15,2.18,2.20,2.22,2.24,2.24,2.24,2.24],last:[1.9,1.92,1.95,1.98,2.0,2.02,2.05,2.08,2.1,2.12,2.14,2.15]},
                {title:'平均订单金额',value:'4100元',sub:'环比+3% 同比+8%',curr:[3600,3700,3750,3800,3850,3900,3950,4000,4050,4080,4100,4100],last:[3300,3350,3400,3450,3500,3550,3600,3650,3700,3750,3800,3850]},
                {title:'平均订单商品数',value:'1.38件',sub:'环比+0.03件 同比+0.08件',curr:[1.28,1.29,1.30,1.31,1.32,1.33,1.34,1.35,1.36,1.37,1.38,1.38],last:[1.25,1.26,1.27,1.28,1.29,1.30,1.31,1.32,1.33,1.34,1.35,1.35]}
            ]},
            offline: {
                kpis:[
                    {title:'过店客流',value:'1.6万',sub:'环比-9% 同比-5%',curr:[1.9,1.85,1.8,1.78,1.75,1.72,1.7,1.67,1.65,1.63,1.61,1.6],last:[1.85,1.82,1.80,1.78,1.76,1.74,1.72,1.70,1.69,1.68,1.67,1.66]},
                    {title:'进店客流',value:'0.22万',sub:'环比-15% 同比-10%',curr:[0.28,0.27,0.27,0.26,0.26,0.25,0.25,0.24,0.24,0.23,0.23,0.22],last:[0.26,0.26,0.26,0.25,0.25,0.25,0.24,0.24,0.24,0.24,0.24,0.24]},
                    {title:'支付转化率',value:'6.5%',sub:'环比-0.6pp 同比-0.3pp',curr:[7.5,7.3,7.1,7.0,6.9,6.8,6.7,6.6,6.6,6.5,6.5,6.5],last:[7.2,7.1,7.0,6.9,6.8,6.8,6.8,6.8,6.8,6.8,6.8,6.8]},
                    {title:'预约到店数',value:'120个',sub:'环比-5% 同比+2%',curr:[135,132,130,128,126,125,124,122,121,120,120,120],last:[110,112,114,115,116,118,119,120,120,120,120,118]},
                    {title:'平均订单金额',value:'10,500元',sub:'环比-3% 同比-8%',curr:[11800,11500,11300,11100,11000,10900,10800,10700,10600,10550,10520,10500],last:[12200,12100,11900,11700,11500,11300,11200,11100,11000,11000,10900,10800]},
                    {title:'平均订单商品数',value:'1.12件',sub:'环比-0.05件 同比-0.08件',curr:[1.22,1.21,1.20,1.19,1.18,1.17,1.16,1.15,1.14,1.13,1.12,1.12],last:[1.26,1.25,1.24,1.23,1.22,1.21,1.20,1.20,1.20,1.20,1.20,1.20]}
                ],
                funnel:{steps:['过店客流','进店客流','加粉(企微)','成交客流'],curr:[16000,2200,950,143],last:[16600,2440,1100,165]},
                funnelTrends:{
                    '进店率(进店/过店)':{curr:[13.5,13.5,13.7,13.6,13.5,13.4,13.3,13.2,13.1,13.1,13.0,13.0],last:[14.3,14.2,14.2,14.1,14.0,13.9,13.9,13.8,13.7,13.7,13.7,13.7]},
                    '加粉率(加粉/进店)':{curr:[42.5,42.3,42.0,41.8,41.5,41.2,41.0,41.0,41.0,41.0,41.0,43.2],last:[44.5,44.2,44.0,43.8,43.5,43.2,43.0,42.8,42.5,42.3,42.0,41.8]},
                    '成交率(成交/加粉)':{curr:[15.0,14.9,14.8,14.8,14.7,14.7,14.6,14.6,14.5,14.5,14.5,15.1],last:[16.0,15.9,15.8,15.7,15.6,15.5,15.4,15.3,15.2,15.2,15.1,15.0]}
                },
                detailRows:[{region:'欧美区(全部)',passingTraffic:'1.6万',passingYoY:'-9%',enteringTraffic:'0.22万',enteringYoY:'-15%',paymentRate:'6.5%',paymentRateYoY:'-0.6pp',appointmentCount:'120',appointmentYoY:'-5%',appointmentRate:'65.0%',appointmentRateYoY:'+0.8pp',avgOrderAmt:'10,500元',avgOrderAmtYoY:'-10%',avgItemCount:'1.12件',avgItemCountYoY:'-0.15',addFanCount:'950',addFanCountYoY:'-12%',enterRate:'13.75%',enterRateYoY:'-0.9pp',addFanRate:'43.2%',addFanRateYoY:'-1.8pp',dealRate:'38.5%',dealRateYoY:'-3.5pp'}]
            },
            online: {
                kpis:[
                    {title:'PV',value:'58.5万',sub:'环比+8% 同比+15%',curr:[48,50,52,54,55,56,57.5,57.8,58,58.2,58.4,58.5],last:[46,47,48,49.5,50.5,51.5,52,52.5,53,53.5,54,54.5]},
                    {title:'UV',value:'9.8万',sub:'环比+5% 同比+12%',curr:[8.5,8.8,9.0,9.2,9.4,9.5,9.6,9.7,9.8,9.8,9.8,9.8],last:[8.0,8.2,8.4,8.6,8.8,9.0,9.1,9.2,9.3,9.4,9.5,9.6]},
                    {title:'支付转化率',value:'2.24%',sub:'环比+0.1pp 同比+0.2pp',curr:[2.0,2.05,2.1,2.12,2.15,2.18,2.20,2.22,2.24,2.24,2.24,2.24],last:[1.9,1.92,1.95,1.98,2.0,2.02,2.05,2.08,2.1,2.12,2.14,2.15]},
                    {title:'平均订单金额',value:'4100元',sub:'环比+3% 同比+8%',curr:[3600,3700,3750,3800,3850,3900,3950,4000,4050,4080,4100,4100],last:[3300,3350,3400,3450,3500,3550,3600,3650,3700,3750,3800,3850]},
                    {title:'平均订单商品数',value:'1.38件',sub:'环比+0.03件 同比+0.08件',curr:[1.28,1.29,1.30,1.31,1.32,1.33,1.34,1.35,1.36,1.37,1.38,1.38],last:[1.25,1.26,1.27,1.28,1.29,1.30,1.31,1.32,1.33,1.34,1.35,1.35]},
                    {title:'平均访问时长',value:'118s',sub:'环比+3s 同比+8s',curr:[105,107,108,110,111,112,114,115,116,117,118,118],last:[96,97,98,100,102,104,105,107,108,110,111,112]}
                ],
                funnel:{steps:['访问UV','查看商品','加购','发起结账','支付信息','购买','上传ID','上传人脸'],curr:[98000,51000,12800,5200,4000,2390,1910,1550],last:[88000,45000,11000,4500,3500,2090,1680,1380]},
                funnelTrends:{
                    'UV→查看商品转化率%':{curr:[52.0,52.1,52.1,52.2,52.2,52.3,52.0,52.0,52.0,52.0,52.0,52.0],last:[51.1,51.2,51.3,51.4,51.5,51.6,51.5,51.4,51.3,51.2,51.1,51.1]},
                    '查看→加购转化率%':{curr:[25.1,25.1,25.1,25.1,25.1,25.1,25.1,25.1,25.1,25.1,25.1,25.1],last:[24.4,24.4,24.4,24.5,24.5,24.6,24.6,24.6,24.6,24.6,24.6,24.6]},
                    '加购→发起结账转化率%':{curr:[40.6,40.6,40.6,40.6,40.6,40.6,40.6,40.6,40.6,40.6,40.6,40.6],last:[40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9]},
                    '结账→支付信息转化率%':{curr:[76.9,76.9,76.9,76.9,76.9,76.9,76.9,76.9,76.9,76.9,76.9,76.9],last:[77.8,77.8,77.8,77.8,77.8,77.8,77.8,77.8,77.8,77.8,77.8,77.8]},
                    '支付信息→购买转化率%':{curr:[59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8],last:[59.7,59.7,59.7,59.7,59.7,59.7,59.7,59.7,59.7,59.7,59.7,59.7]},
                    '购买→上传ID转化率%':{curr:[79.9,79.9,79.9,79.9,79.9,79.9,79.9,79.9,79.9,79.9,79.9,79.9],last:[80.4,80.4,80.4,80.4,80.4,80.4,80.4,80.4,80.4,80.4,80.4,80.4]},
                    'ID→上传人脸转化率%':{curr:[81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2],last:[81.6,81.6,81.6,81.6,81.6,81.6,81.6,81.6,81.6,81.6,81.6,81.6]}
                },
                detailRows:[
                    {channel:'欧美官网',pv:'35.2万',pvYoY:'+18%',uv:'5.9万',uvYoY:'+15%',paymentRate:'2.5%',paymentRateYoY:'+0.3pp',avgAmount:'4800元',avgAmountYoY:'+10%',avgItems:'1.42件',avgItemsYoY:'+0.08',avgDuration:'125s',avgDurationYoY:'+10s',marketingCost:'45万',contentPublish:'8'},
                    {channel:'海外社交平台',pv:'23.3万',pvYoY:'+10%',uv:'3.9万',uvYoY:'+8%',paymentRate:'1.9%',paymentRateYoY:'-0.1pp',avgAmount:'3200元',avgAmountYoY:'+5%',avgItems:'1.28件',avgItemsYoY:'+0.02',avgDuration:'108s',avgDurationYoY:'+5s',marketingCost:'30万',contentPublish:'12'}
                ]
            }
        },
        asiaTab: {
            label: '亚太区',
            overall: { kpis:[
                {title:'访问用户次数(UV)',value:'5.8万',sub:'环比+6% 同比+10%',curr:[5.0,5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.75,5.8,5.8,5.8],last:[4.8,4.9,5.0,5.1,5.2,5.3,5.4,5.5,5.6,5.65,5.7,5.7]},
                {title:'成交订单数',value:'0.18万',sub:'环比+8% 同比+12%',curr:[0.15,0.15,0.16,0.16,0.17,0.17,0.17,0.18,0.18,0.18,0.18,0.18],last:[0.14,0.14,0.15,0.15,0.15,0.16,0.16,0.16,0.16,0.17,0.17,0.17]},
                {title:'支付转化率',value:'3.10%',sub:'环比+0.15pp 同比+0.3pp',curr:[2.7,2.75,2.8,2.85,2.9,2.95,3.0,3.02,3.05,3.08,3.10,3.10],last:[2.5,2.55,2.6,2.65,2.7,2.75,2.8,2.82,2.85,2.88,2.90,2.92]},
                {title:'平均订单金额',value:'4250元',sub:'环比+2.5% 同比+6%',curr:[3800,3850,3900,3950,4000,4050,4100,4150,4180,4220,4250,4250],last:[3500,3560,3600,3650,3700,3750,3800,3850,3900,3940,3980,4020]},
                {title:'平均订单商品数',value:'1.40件',sub:'环比+0.04件 同比+0.1件',curr:[1.28,1.29,1.30,1.31,1.32,1.33,1.35,1.36,1.37,1.38,1.40,1.40],last:[1.25,1.26,1.27,1.28,1.29,1.30,1.31,1.32,1.33,1.35,1.36,1.38]}
            ]},
            offline: {
                kpis:[
                    {title:'过店客流',value:'2.3万',sub:'环比+3% 同比+5%',curr:[2.1,2.12,2.15,2.18,2.20,2.22,2.24,2.26,2.28,2.29,2.30,2.30],last:[2.0,2.02,2.05,2.08,2.1,2.12,2.15,2.17,2.18,2.20,2.22,2.23]},
                    {title:'进店客流',value:'0.42万',sub:'环比+1% 同比+3%',curr:[0.39,0.39,0.40,0.40,0.41,0.41,0.41,0.41,0.42,0.42,0.42,0.42],last:[0.38,0.38,0.39,0.39,0.39,0.40,0.40,0.40,0.41,0.41,0.41,0.41]},
                    {title:'支付转化率',value:'7.2%',sub:'环比-0.3pp 同比-0.1pp',curr:[7.8,7.7,7.6,7.5,7.5,7.4,7.4,7.3,7.3,7.2,7.2,7.2],last:[7.5,7.4,7.4,7.4,7.3,7.3,7.3,7.3,7.3,7.3,7.3,7.3]},
                    {title:'预约到店数',value:'200个',sub:'环比+8% 同比+12%',curr:[165,168,172,175,178,182,185,188,192,196,200,200],last:[148,150,153,156,159,163,168,172,176,180,182,185]},
                    {title:'平均订单金额',value:'11,800元',sub:'环比-3% 同比-5%',curr:[13000,12800,12600,12400,12300,12200,12100,12000,11900,11850,11820,11800],last:[13500,13300,13200,13000,12900,12800,12700,12600,12500,12450,12400,12350]},
                    {title:'平均订单商品数',value:'1.15件',sub:'环比-0.04件 同比-0.08件',curr:[1.25,1.24,1.23,1.22,1.21,1.20,1.20,1.19,1.18,1.17,1.16,1.15],last:[1.28,1.27,1.26,1.25,1.24,1.23,1.23,1.23,1.22,1.22,1.22,1.22]}
                ],
                funnel:{steps:['过店客流','进店客流','加粉(企微)','成交客流'],curr:[23000,4200,1850,302],last:[22300,4100,1800,285]},
                funnelTrends:{
                    '进店率(进店/过店)':{curr:[18.3,18.3,18.3,18.3,18.3,18.3,18.3,18.3,18.3,18.3,18.3,18.3],last:[18.0,18.0,18.0,18.0,18.0,18.0,18.0,18.0,18.0,18.1,18.1,18.1]},
                    '加粉率(加粉/进店)':{curr:[44.0,44.0,44.0,44.0,44.0,44.0,44.0,44.0,44.0,44.0,44.0,44.0],last:[43.9,43.9,43.9,43.9,43.9,43.9,43.9,43.9,43.9,43.9,43.9,43.9]},
                    '成交率(成交/加粉)':{curr:[16.3,16.3,16.3,16.3,16.3,16.3,16.3,16.3,16.3,16.3,16.3,16.3],last:[15.8,15.8,15.8,15.8,15.8,15.8,15.8,15.8,15.8,15.8,15.8,15.8]}
                },
                detailRows:[{region:'亚太区(全部)',passingTraffic:'2.3万',passingYoY:'+3%',enteringTraffic:'0.42万',enteringYoY:'+1%',paymentRate:'7.2%',paymentRateYoY:'-0.3pp',appointmentCount:'200',appointmentYoY:'+8%',appointmentRate:'71.0%',appointmentRateYoY:'+3.0pp',avgOrderAmt:'11,800元',avgOrderAmtYoY:'-8%',avgItemCount:'1.15件',avgItemCountYoY:'-0.12',addFanCount:'1,850',addFanCountYoY:'+2%',enterRate:'18.26%',enterRateYoY:'+0.2pp',addFanRate:'44.0%',addFanRateYoY:'+0.5pp',dealRate:'42.5%',dealRateYoY:'-3.0pp'}]
            },
            online: {
                kpis:[
                    {title:'PV',value:'32.5万',sub:'环比+8% 同比+12%',curr:[27,28,29,30,30.5,31,31.5,32,32.2,32.4,32.5,32.5],last:[25,26,27,27.5,28,28.5,29,29.5,30,30.5,31,31.5]},
                    {title:'UV',value:'5.8万',sub:'环比+6% 同比+10%',curr:[5.0,5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.75,5.8,5.8,5.8],last:[4.8,4.9,5.0,5.1,5.2,5.3,5.4,5.5,5.6,5.65,5.7,5.7]},
                    {title:'支付转化率',value:'3.10%',sub:'环比+0.15pp 同比+0.3pp',curr:[2.7,2.75,2.8,2.85,2.9,2.95,3.0,3.02,3.05,3.08,3.10,3.10],last:[2.5,2.55,2.6,2.65,2.7,2.75,2.8,2.82,2.85,2.88,2.90,2.92]},
                    {title:'平均订单金额',value:'4250元',sub:'环比+2.5% 同比+6%',curr:[3800,3850,3900,3950,4000,4050,4100,4150,4180,4220,4250,4250],last:[3500,3560,3600,3650,3700,3750,3800,3850,3900,3940,3980,4020]},
                    {title:'平均订单商品数',value:'1.40件',sub:'环比+0.04件 同比+0.1件',curr:[1.28,1.29,1.30,1.31,1.32,1.33,1.35,1.36,1.37,1.38,1.40,1.40],last:[1.25,1.26,1.27,1.28,1.29,1.30,1.31,1.32,1.33,1.35,1.36,1.38]},
                    {title:'平均访问时长',value:'130s',sub:'环比+5s 同比+12s',curr:[112,114,115,117,119,121,122,124,126,128,130,130],last:[102,104,106,108,110,112,113,115,117,118,120,121]}
                ],
                funnel:{steps:['访问UV','查看商品','加购','发起结账','支付信息','购买','上传ID','上传人脸'],curr:[58000,30800,7800,3200,2480,1500,1200,980],last:[52000,27300,6900,2820,2180,1310,1040,850]},
                funnelTrends:{
                    'UV→查看商品转化率%':{curr:[53.1,53.1,53.1,53.1,53.1,53.1,53.1,53.1,53.1,53.1,53.1,53.1],last:[52.5,52.5,52.5,52.5,52.5,52.5,52.5,52.5,52.5,52.5,52.5,52.5]},
                    '查看→加购转化率%':{curr:[25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3],last:[25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3,25.3]},
                    '加购→发起结账转化率%':{curr:[41.0,41.0,41.0,41.0,41.0,41.0,41.0,41.0,41.0,41.0,41.0,41.0],last:[40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9,40.9]},
                    '结账→支付信息转化率%':{curr:[77.5,77.5,77.5,77.5,77.5,77.5,77.5,77.5,77.5,77.5,77.5,77.5],last:[76.5,76.5,76.5,76.5,76.5,76.5,76.5,76.5,76.5,76.5,76.5,76.5]},
                    '支付信息→购买转化率%':{curr:[60.5,60.5,60.5,60.5,60.5,60.5,60.5,60.5,60.5,60.5,60.5,60.5],last:[60.1,60.1,60.1,60.1,60.1,60.1,60.1,60.1,60.1,60.1,60.1,60.1]},
                    '购买→上传ID转化率%':{curr:[80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0],last:[79.4,79.4,79.4,79.4,79.4,79.4,79.4,79.4,79.4,79.4,79.4,79.4]},
                    'ID→上传人脸转化率%':{curr:[81.7,81.7,81.7,81.7,81.7,81.7,81.7,81.7,81.7,81.7,81.7,81.7],last:[81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2,81.2]}
                },
                detailRows:[
                    {channel:'亚太官网',pv:'18.2万',pvYoY:'+15%',uv:'3.5万',uvYoY:'+12%',paymentRate:'3.3%',paymentRateYoY:'+0.4pp',avgAmount:'4890元',avgAmountYoY:'+6%',avgItems:'1.28件',avgItemsYoY:'+0.04',avgDuration:'135s',avgDurationYoY:'+8s',marketingCost:'15万',contentPublish:'4'},
                    {channel:'亚太社交平台',pv:'14.3万',pvYoY:'+8%',uv:'2.3万',uvYoY:'+6%',paymentRate:'2.8%',paymentRateYoY:'+0.2pp',avgAmount:'3500元',avgAmountYoY:'+4%',avgItems:'1.35件',avgItemsYoY:'+0.05',avgDuration:'118s',avgDurationYoY:'+5s',marketingCost:'12万',contentPublish:'6'}
                ]
            }
        },
        emergingTab: {
            label: '新兴国家区',
            overall: { kpis:[
                {title:'访问用户次数(UV)',value:'3.2万',sub:'环比+15% 同比+28%',curr:[2.3,2.4,2.5,2.6,2.7,2.8,2.9,3.0,3.05,3.1,3.15,3.2],last:[2.0,2.1,2.2,2.3,2.4,2.5,2.55,2.6,2.65,2.7,2.75,2.82]},
                {title:'成交订单数',value:'0.08万',sub:'环比+12% 同比+25%',curr:[0.06,0.06,0.06,0.07,0.07,0.07,0.07,0.07,0.08,0.08,0.08,0.08],last:[0.05,0.05,0.05,0.06,0.06,0.06,0.06,0.06,0.06,0.06,0.07,0.07]},
                {title:'支付转化率',value:'2.50%',sub:'环比+0.2pp 同比+0.5pp',curr:[1.9,1.95,2.0,2.05,2.1,2.15,2.2,2.25,2.35,2.40,2.50,2.50],last:[1.7,1.75,1.8,1.85,1.9,1.95,2.0,2.05,2.1,2.15,2.2,2.25]},
                {title:'平均订单金额',value:'2850元',sub:'环比+5% 同比+10%',curr:[2400,2450,2500,2550,2600,2650,2700,2720,2750,2780,2850,2850],last:[2200,2250,2300,2350,2400,2450,2480,2500,2530,2560,2600,2650]},
                {title:'平均订单商品数',value:'1.25件',sub:'环比+0.05件 同比+0.1件',curr:[1.12,1.13,1.14,1.15,1.16,1.18,1.19,1.20,1.21,1.23,1.25,1.25],last:[1.10,1.11,1.12,1.13,1.14,1.15,1.16,1.16,1.17,1.18,1.19,1.20]}
            ]},
            offline: {
                kpis:[
                    {title:'过店客流',value:'0.8万',sub:'环比+8% 同比+20%',curr:[0.60,0.62,0.64,0.66,0.68,0.70,0.72,0.74,0.76,0.78,0.80,0.80],last:[0.55,0.57,0.58,0.60,0.62,0.64,0.65,0.66,0.67,0.68,0.69,0.70]},
                    {title:'进店客流',value:'0.12万',sub:'环比+6% 同比+18%',curr:[0.09,0.09,0.10,0.10,0.10,0.10,0.11,0.11,0.11,0.12,0.12,0.12],last:[0.08,0.08,0.08,0.09,0.09,0.09,0.09,0.10,0.10,0.10,0.10,0.10]},
                    {title:'支付转化率',value:'5.8%',sub:'环比+0.3pp 同比+1.2pp',curr:[4.8,4.9,5.0,5.1,5.2,5.3,5.4,5.5,5.6,5.7,5.8,5.8],last:[4.2,4.3,4.4,4.5,4.6,4.65,4.7,4.75,4.8,4.85,4.9,4.95]},
                    {title:'预约到店数',value:'85个',sub:'环比+12% 同比+30%',curr:[58,60,62,64,66,68,70,72,75,78,82,85],last:[45,47,49,51,53,55,58,60,63,66,68,71]},
                    {title:'平均订单金额',value:'8,500元',sub:'环比+4% 同比+8%',curr:[7500,7600,7700,7800,7900,7980,8050,8100,8200,8300,8450,8500],last:[7000,7100,7200,7300,7500,7600,7700,7800,7900,7950,8000,8100]},
                    {title:'平均订单商品数',value:'1.08件',sub:'环比+0.03件 同比+0.06件',curr:[1.00,1.01,1.02,1.02,1.03,1.04,1.04,1.05,1.06,1.07,1.08,1.08],last:[1.00,1.00,1.01,1.01,1.01,1.02,1.02,1.02,1.02,1.02,1.02,1.02]}
                ],
                funnel:{steps:['过店客流','进店客流','加粉(企微)','成交客流'],curr:[8000,1200,480,70],last:[7000,1000,400,58]},
                funnelTrends:{
                    '进店率(进店/过店)':{curr:[15.0,14.8,15.0,15.0,15.0,14.8,15.0,15.0,15.0,15.0,15.0,15.0],last:[14.5,14.4,14.3,14.3,14.3,14.3,14.3,14.4,14.5,14.5,14.5,14.5]},
                    '加粉率(加粉/进店)':{curr:[40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0],last:[40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0]},
                    '成交率(成交/加粉)':{curr:[14.6,14.6,14.6,14.6,14.6,14.6,14.6,14.6,14.6,14.6,14.6,14.6],last:[14.5,14.5,14.5,14.5,14.5,14.5,14.5,14.5,14.5,14.5,14.5,14.5]}
                },
                detailRows:[{region:'新兴国家区(全部)',passingTraffic:'0.8万',passingYoY:'+8%',enteringTraffic:'0.12万',enteringYoY:'+6%',paymentRate:'5.8%',paymentRateYoY:'+0.3pp',appointmentCount:'85',appointmentYoY:'+12%',appointmentRate:'68.0%',appointmentRateYoY:'+2.5pp',avgOrderAmt:'8,500元',avgOrderAmtYoY:'+5%',avgItemCount:'1.08件',avgItemCountYoY:'+0.02',addFanCount:'480',addFanCountYoY:'+15%',enterRate:'15.0%',enterRateYoY:'+0.5pp',addFanRate:'40.0%',addFanRateYoY:'+0.5pp',dealRate:'14.6%',dealRateYoY:'+0.5pp'}]
            },
            online: {
                kpis:[
                    {title:'PV',value:'18.5万',sub:'环比+18% 同比+30%',curr:[13,13.5,14,14.5,15,15.5,16,16.5,17,17.5,18,18.5],last:[10,10.5,11,11.5,12,12.5,13,13.5,14,14.2,14.5,14.8]},
                    {title:'UV',value:'3.2万',sub:'环比+15% 同比+28%',curr:[2.3,2.4,2.5,2.6,2.7,2.8,2.9,3.0,3.05,3.1,3.15,3.2],last:[2.0,2.1,2.2,2.3,2.4,2.5,2.55,2.6,2.65,2.7,2.75,2.82]},
                    {title:'支付转化率',value:'2.50%',sub:'环比+0.2pp 同比+0.5pp',curr:[1.9,1.95,2.0,2.05,2.1,2.15,2.2,2.25,2.35,2.40,2.50,2.50],last:[1.7,1.75,1.8,1.85,1.9,1.95,2.0,2.05,2.1,2.15,2.2,2.25]},
                    {title:'平均订单金额',value:'2850元',sub:'环比+5% 同比+10%',curr:[2400,2450,2500,2550,2600,2650,2700,2720,2750,2780,2850,2850],last:[2200,2250,2300,2350,2400,2450,2480,2500,2530,2560,2600,2650]},
                    {title:'平均订单商品数',value:'1.25件',sub:'环比+0.05件 同比+0.1件',curr:[1.12,1.13,1.14,1.15,1.16,1.18,1.19,1.20,1.21,1.23,1.25,1.25],last:[1.10,1.11,1.12,1.13,1.14,1.15,1.16,1.16,1.17,1.18,1.19,1.20]},
                    {title:'平均访问时长',value:'88s',sub:'环比+5s 同比+10s',curr:[72,74,75,77,78,80,81,82,84,85,87,88],last:[65,66,68,70,71,73,74,76,77,78,79,80]}
                ],
                funnel:{steps:['访问UV','查看商品','加购','发起结账','支付信息','购买','上传ID','上传人脸'],curr:[32000,16000,3800,1500,1150,690,550,450],last:[26000,12800,3000,1200,920,550,440,360]},
                funnelTrends:{
                    'UV→查看商品转化率%':{curr:[50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0,50.0],last:[49.2,49.2,49.2,49.2,49.2,49.2,49.2,49.2,49.2,49.2,49.2,49.2]},
                    '查看→加购转化率%':{curr:[23.8,23.8,23.8,23.8,23.8,23.8,23.8,23.8,23.8,23.8,23.8,23.8],last:[23.4,23.4,23.4,23.4,23.4,23.4,23.4,23.4,23.4,23.4,23.4,23.4]},
                    '加购→发起结账转化率%':{curr:[39.5,39.5,39.5,39.5,39.5,39.5,39.5,39.5,39.5,39.5,39.5,39.5],last:[40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0,40.0]},
                    '结账→支付信息转化率%':{curr:[76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7],last:[76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7,76.7]},
                    '支付信息→购买转化率%':{curr:[60.0,60.0,60.0,60.0,60.0,60.0,60.0,60.0,60.0,60.0,60.0,60.0],last:[59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8,59.8]},
                    '购买→上传ID转化率%':{curr:[79.7,79.7,79.7,79.7,79.7,79.7,79.7,79.7,79.7,79.7,79.7,79.7],last:[80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0,80.0]},
                    'ID→上传人脸转化率%':{curr:[81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8],last:[81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8,81.8]}
                },
                detailRows:[
                    {channel:'新兴国家官网',pv:'9.8万',pvYoY:'+30%',uv:'1.9万',uvYoY:'+28%',paymentRate:'1.7%',paymentRateYoY:'-0.3pp',avgAmount:'1320元',avgAmountYoY:'-2%',avgItems:'1.01件',avgItemsYoY:'-0.01',avgDuration:'76s',avgDurationYoY:'-1s',marketingCost:'8万',contentPublish:'2'},
                    {channel:'新兴国家社交',pv:'8.7万',pvYoY:'+25%',uv:'1.3万',uvYoY:'+22%',paymentRate:'2.1%',paymentRateYoY:'+0.3pp',avgAmount:'2200元',avgAmountYoY:'+8%',avgItems:'1.22件',avgItemsYoY:'+0.05',avgDuration:'95s',avgDurationYoY:'+8s',marketingCost:'6万',contentPublish:'5'}
                ]
            }
        }
    };

    // ---- 渲染函数 ----
    function renderConversionModule() {
        disposeConvCharts();
        const tabData = CD[currentConvTab];
        const container = document.getElementById('conversionDynamicContainer');
        const uid = currentConvTab;

        // Helper: colorize class
        function ycc(v){ return (v && (v.includes('+') || (!v.includes('-') && parseFloat(v) > 0))) ? 'positive-number' : 'negative-number'; }

        // Build overall KPI HTML
        const ovKpiHtml = tabData.overall.kpis.map((m, idx) =>
            `<div class="kpi-card" onclick="updateConvOverallTrend('${uid}',${idx})" style="cursor:pointer;">
                <div class="kpi-title"><strong>${m.title}</strong></div>
                <div class="kpi-value">${m.value}</div>
                <div class="kpi-sub">${colorizeSub(m.sub)}</div>
            </div>`).join('');

        // Build offline KPI HTML
        const ofKpiHtml = tabData.offline.kpis.map((m, idx) =>
            `<div class="kpi-card" onclick="updateConvOfflineTrend('${uid}',${idx})" style="cursor:pointer;">
                <div class="kpi-title"><strong>${m.title}</strong></div>
                <div class="kpi-value">${m.value}</div>
                <div class="kpi-sub">${colorizeSub(m.sub)}</div>
            </div>`).join('');

        // Build online KPI HTML
        const onKpiHtml = tabData.online.kpis.map((m, idx) =>
            `<div class="kpi-card" onclick="updateConvOnlineTrend('${uid}',${idx})" style="cursor:pointer;">
                <div class="kpi-title"><strong>${m.title}</strong></div>
                <div class="kpi-value">${m.value}</div>
                <div class="kpi-sub">${colorizeSub(m.sub)}</div>
            </div>`).join('');

        // Offline detail table
        const ofDetailHtml = tabData.offline.detailRows.map(r => `<tr>
            <td>${r.region}</td>
            <td>${r.passingTraffic}</td><td class="${ycc(r.passingYoY)}">${r.passingYoY}</td>
            <td>${r.enteringTraffic}</td><td class="${ycc(r.enteringYoY)}">${r.enteringYoY}</td>
            <td>${r.paymentRate}</td><td class="${ycc(r.paymentRateYoY)}">${r.paymentRateYoY}</td>
            <td>${r.appointmentCount}</td><td class="${ycc(r.appointmentYoY)}">${r.appointmentYoY}</td>
            <td>${r.appointmentRate}</td><td class="${ycc(r.appointmentRateYoY)}">${r.appointmentRateYoY}</td>
            <td>${r.avgOrderAmt}</td><td class="${ycc(r.avgOrderAmtYoY)}">${r.avgOrderAmtYoY}</td>
            <td>${r.avgItemCount}</td><td class="${ycc(r.avgItemCountYoY)}">${r.avgItemCountYoY}</td>
            <td>${r.addFanCount}</td><td class="${ycc(r.addFanCountYoY)}">${r.addFanCountYoY}</td>
            <td>${r.enterRate}</td><td class="${ycc(r.enterRateYoY)}">${r.enterRateYoY}</td>
            <td>${r.addFanRate}</td><td class="${ycc(r.addFanRateYoY)}">${r.addFanRateYoY}</td>
            <td>${r.dealRate}</td><td class="${ycc(r.dealRateYoY)}">${r.dealRateYoY}</td>
        </tr>`).join('');

        // Online detail table
        const onDetailHtml = tabData.online.detailRows.map(r => `<tr>
            <td>${r.channel}</td><td>${r.pv}</td><td class="${ycc(r.pvYoY)}">${r.pvYoY}</td>
            <td>${r.uv}</td><td class="${ycc(r.uvYoY)}">${r.uvYoY}</td>
            <td>${r.paymentRate}</td><td class="${ycc(r.paymentRateYoY)}">${r.paymentRateYoY}</td>
            <td>${r.avgAmount}</td><td class="${ycc(r.avgAmountYoY)}">${r.avgAmountYoY}</td>
            <td>${r.avgItems}</td><td class="${ycc(r.avgItemsYoY)}">${r.avgItemsYoY}</td>
            <td>${r.avgDuration}</td><td class="${ycc(r.avgDurationYoY)}">${r.avgDurationYoY}</td>
            <td>${r.marketingCost}</td><td>${r.contentPublish}</td>
        </tr>`).join('');

        container.innerHTML = `
            <!-- 整体部分 -->
            <div class="section-divider">📊 整体概况</div>
            <div class="kpi-grid" id="ovKpiGrid_${uid}">${ovKpiHtml}</div>
            <div class="combined-chart-container">
                <div class="chart-header">📈 整体指标趋势（近12个月 vs 去年同比）<span id="ovLabel_${uid}" style="margin-left:12px;color:#5f6f80;">点击指标卡查看</span></div>
                <div id="ovTrend_${uid}" style="height:280px;"></div>
            </div>

            <!-- 线下部分 -->
            <div class="section-divider">🏬 线下</div>
            <div class="kpi-grid" id="ofKpiGrid_${uid}">${ofKpiHtml}</div>
            <div class="combined-chart-container">
                <div class="chart-header">📈 线下指标趋势<span id="ofLabel_${uid}" style="margin-left:12px;color:#5f6f80;">点击指标卡查看</span></div>
                <div id="ofTrend_${uid}" style="height:260px;"></div>
            </div>
            <div class="funnel-layout">
                <div class="funnel-chart-box" id="ofFunnel_${uid}"></div>
                <div class="trend-detail-box">
                    <p style="margin-bottom:8px;color:#5f6f80;font-size:13px;">💡 点击漏斗环节 → 查看对应转化率趋势（含同比）</p>
                    <div id="ofFunnelTrend_${uid}" style="height:220px;"></div>
                </div>
            </div>
            <div>
                <div class="card-header" style="margin-top:16px;"><h4>🏢 线下大区明细</h4></div>
                <table class="data-table"><thead><tr>
                    <th>大区</th><th>过店客流</th><th>同比</th><th>进店客流</th><th>同比</th>
                    <th>支付转化率</th><th>同比</th><th>预约到店数</th><th>同比</th><th>预约到店率</th><th>同比</th>
                    <th>平均订单金额</th><th>同比</th><th>平均订单商品数</th><th>同比</th>
                    <th>加粉数</th><th>同比</th><th>进店率</th><th>同比</th><th>加粉率</th><th>同比</th><th>成交率</th><th>同比</th>
                </tr></thead><tbody>${ofDetailHtml}</tbody></table>
            </div>

            <!-- 线上部分 -->
            <div class="section-divider">💻 线上</div>
            <div class="kpi-grid" id="onKpiGrid_${uid}">${onKpiHtml}</div>
            <div class="combined-chart-container">
                <div class="chart-header">📈 线上指标趋势<span id="onLabel_${uid}" style="margin-left:12px;color:#5f6f80;">点击指标卡查看</span></div>
                <div id="onTrend_${uid}" style="height:260px;"></div>
            </div>
            <div class="funnel-layout">
                <div class="funnel-chart-box" id="onFunnel_${uid}"></div>
                <div class="trend-detail-box">
                    <p style="margin-bottom:8px;color:#5f6f80;font-size:13px;">💡 点击漏斗环节 → 查看对应转化率趋势（含同比）</p>
                    <div id="onFunnelTrend_${uid}" style="height:220px;"></div>
                </div>
            </div>
            <div>
                <div class="card-header" style="margin-top:16px;"><h4>📋 线上渠道明细</h4></div>
                <table class="data-table"><thead><tr>
                    <th>渠道</th><th>PV</th><th>PV同比</th><th>UV</th><th>UV同比</th>
                    <th>支付转化率</th><th>同比</th><th>平均订单金额</th><th>同比</th>
                    <th>平均订单商品数</th><th>同比</th><th>平均访问时长</th><th>同比</th>
                    <th>营销花费(万)</th><th>内容发布量</th>
                </tr></thead><tbody>${onDetailHtml}</tbody></table>
            </div>
        `;

        // Init charts
        setTimeout(() => {
            // Overall default chart
            updateConvOverallTrend(uid, 0);
            // Offline default chart
            updateConvOfflineTrend(uid, 0);
            // Offline funnel
            renderConvOfflineFunnel(uid);
            // Online default chart
            updateConvOnlineTrend(uid, 0);
            // Online funnel
            renderConvOnlineFunnel(uid);
        }, 50);
    }

    function updateConvOverallTrend(uid, idx) {
        const m = CD[uid].overall.kpis[idx];
        const el = document.getElementById('ovTrend_' + uid);
        if (!el) return;
        if (convCharts['ovTrend_' + uid]) { try { convCharts['ovTrend_' + uid].dispose(); } catch(e){} }
        const c = echarts.init(el);
        convCharts['ovTrend_' + uid] = c;
        c.setOption({ tooltip:{trigger:'axis'}, legend:{data:[m.title+'(本年)',m.title+'(去年同比)']},
            xAxis:{type:'category',data:convMonths}, yAxis:{type:'value'},
            series:[{name:m.title+'(本年)',type:'line',data:m.curr,smooth:true,lineStyle:{width:2,color:'#2b5f8a'}},
                    {name:m.title+'(去年同比)',type:'line',data:m.last,lineStyle:{type:'dashed',width:2,color:'#e67e22'}}]});
        const lbl = document.getElementById('ovLabel_' + uid);
        if (lbl) lbl.innerText = '当前: ' + m.title;
    }

    function updateConvOfflineTrend(uid, idx) {
        const m = CD[uid].offline.kpis[idx];
        const el = document.getElementById('ofTrend_' + uid);
        if (!el) return;
        if (convCharts['ofTrend_' + uid]) { try { convCharts['ofTrend_' + uid].dispose(); } catch(e){} }
        const c = echarts.init(el);
        convCharts['ofTrend_' + uid] = c;
        c.setOption({ tooltip:{trigger:'axis'}, legend:{data:[m.title+'(本年)',m.title+'(去年同比)']},
            xAxis:{type:'category',data:convMonths}, yAxis:{type:'value'},
            series:[{name:m.title+'(本年)',type:'line',data:m.curr,smooth:true,lineStyle:{width:2,color:'#2b5f8a'}},
                    {name:m.title+'(去年同比)',type:'line',data:m.last,lineStyle:{type:'dashed',width:2,color:'#e67e22'}}]});
        const lbl = document.getElementById('ofLabel_' + uid);
        if (lbl) lbl.innerText = '当前: ' + m.title;
    }

    function renderConvOfflineFunnel(uid) {
        const fd = CD[uid].offline.funnel;
        const el = document.getElementById('ofFunnel_' + uid);
        if (!el) return;
        if (convCharts['ofFunnel_' + uid]) { try { convCharts['ofFunnel_' + uid].dispose(); } catch(e){} }
        const fc = echarts.init(el);
        convCharts['ofFunnel_' + uid] = fc;
        fc.setOption({ tooltip:{trigger:'item',formatter:'{b}: {c}'},
            series:[{type:'funnel',left:'10%',width:'80%',minSize:'20%',
                data:fd.steps.map((s,i)=>({name:s,value:fd.curr[i]})),
                label:{show:true,position:'inside',formatter:'{b}'},
                itemStyle:{opacity:0.9}}]});
        fc.off('click');
        fc.on('click', params => {
            const fTrends = CD[uid].offline.funnelTrends;
            const keys = Object.keys(fTrends);
            // Map step index to trend key
            const stepIdx = fd.steps.indexOf(params.name);
            const trendKey = keys[stepIdx > 0 ? stepIdx - 1 : 0];
            if (!trendKey) return;
            updateConvOfflineFunnelTrend(uid, trendKey);
        });
        // Default: first funnel trend
        const firstKey = Object.keys(CD[uid].offline.funnelTrends)[0];
        if (firstKey) updateConvOfflineFunnelTrend(uid, firstKey);
    }

    function updateConvOfflineFunnelTrend(uid, key) {
        const td = CD[uid].offline.funnelTrends[key];
        const el = document.getElementById('ofFunnelTrend_' + uid);
        if (!el || !td) return;
        if (convCharts['ofFunnelTrend_' + uid]) { try { convCharts['ofFunnelTrend_' + uid].dispose(); } catch(e){} }
        const c = echarts.init(el);
        convCharts['ofFunnelTrend_' + uid] = c;
        c.setOption({ tooltip:{trigger:'axis'}, legend:{data:[key+'(本年)',key+'(去年同比)']},
            xAxis:{data:convMonths}, yAxis:{type:'value',name:'转化率%'},
            series:[{name:key+'(本年)',type:'line',data:td.curr,lineStyle:{color:'#2b5f8a',width:2}},
                    {name:key+'(去年同比)',type:'line',data:td.last,lineStyle:{type:'dashed',color:'#e67e22'}}]});
    }

    function updateConvOnlineTrend(uid, idx) {
        const m = CD[uid].online.kpis[idx];
        const el = document.getElementById('onTrend_' + uid);
        if (!el) return;
        if (convCharts['onTrend_' + uid]) { try { convCharts['onTrend_' + uid].dispose(); } catch(e){} }
        const c = echarts.init(el);
        convCharts['onTrend_' + uid] = c;
        c.setOption({ tooltip:{trigger:'axis'}, legend:{data:[m.title+'(本年)',m.title+'(去年同比)']},
            xAxis:{type:'category',data:convMonths}, yAxis:{type:'value'},
            series:[{name:m.title+'(本年)',type:'line',data:m.curr,smooth:true,lineStyle:{width:2,color:'#2b5f8a'}},
                    {name:m.title+'(去年同比)',type:'line',data:m.last,lineStyle:{type:'dashed',width:2,color:'#e67e22'}}]});
        const lbl = document.getElementById('onLabel_' + uid);
        if (lbl) lbl.innerText = '当前: ' + m.title;
    }

    function renderConvOnlineFunnel(uid) {
        const fd = CD[uid].online.funnel;
        const el = document.getElementById('onFunnel_' + uid);
        if (!el) return;
        if (convCharts['onFunnel_' + uid]) { try { convCharts['onFunnel_' + uid].dispose(); } catch(e){} }
        const fc = echarts.init(el);
        convCharts['onFunnel_' + uid] = fc;
        fc.setOption({ tooltip:{trigger:'item',formatter:'{b}: {c}'},
            series:[{type:'funnel',left:'5%',width:'90%',minSize:'10%',
                data:fd.steps.map((s,i)=>({name:s,value:fd.curr[i]})),
                label:{show:true,position:'inside',formatter:'{b}'},
                itemStyle:{opacity:0.9}}]});
        fc.off('click');
        fc.on('click', params => {
            const fTrends = CD[uid].online.funnelTrends;
            const keys = Object.keys(fTrends);
            const stepIdx = fd.steps.indexOf(params.name);
            const trendKey = keys[stepIdx > 0 ? stepIdx - 1 : 0];
            if (!trendKey) return;
            updateConvOnlineFunnelTrend(uid, trendKey);
        });
        const firstKey = Object.keys(CD[uid].online.funnelTrends)[0];
        if (firstKey) updateConvOnlineFunnelTrend(uid, firstKey);
    }

    function updateConvOnlineFunnelTrend(uid, key) {
        const td = CD[uid].online.funnelTrends[key];
        const el = document.getElementById('onFunnelTrend_' + uid);
        if (!el || !td) return;
        if (convCharts['onFunnelTrend_' + uid]) { try { convCharts['onFunnelTrend_' + uid].dispose(); } catch(e){} }
        const c = echarts.init(el);
        convCharts['onFunnelTrend_' + uid] = c;
        c.setOption({ tooltip:{trigger:'axis'}, legend:{data:[key+'(本年)',key+'(去年同比)']},
            xAxis:{data:convMonths}, yAxis:{type:'value',name:'转化率%'},
            series:[{name:key+'(本年)',type:'line',data:td.curr,lineStyle:{color:'#2b5f8a',width:2}},
                    {name:key+'(去年同比)',type:'line',data:td.last,lineStyle:{type:'dashed',color:'#e67e22'}}]});
    }

    // ========================= 事件监听 =========================
    // 流量转化 5个渠道tab 切换
    document.querySelectorAll('#conversionTabs .tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#conversionTabs .tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentConvTab = btn.getAttribute('data-tab');
            renderConversionModule();  // 流量转化默认渲染全部tab
        });
    });

    // AI导览按钮
    document.getElementById("askBtn").addEventListener("click",()=>{
        document.getElementById("aiResponseBlock").innerHTML=`<strong>🤖 回答:</strong> 欧美区4月份的总销售额为600万，环比增加10%。其中线上销售额为500万，线下为100万。未支付订单率为65%，环比变动不大。CS客单价和占比提高明显。<br><span class="jump-link" id="jumpToOverview">→ 查看经营概览详情</span>`;
        document.getElementById("jumpToOverview").addEventListener("click",()=>{
            // 滚动到经营概览
            document.getElementById("operationOverview").scrollIntoView({behavior:"smooth"});
            // 设置渠道筛选为欧美区
            let sel = document.getElementById("overviewChannelSelect");
            for(let i=0;i<sel.options.length;i++){sel.options[i].selected=(sel.options[i].text==="欧美区");}
            // 设置时间维度为"月"
            document.querySelectorAll('.gran-item').forEach(item=>{
                item.classList.remove('active');
                if(item.textContent.trim()==="月") item.classList.add('active');
            });
            // 触发渠道变更
            handleOverviewChannelChange();
        });
    });

    document.querySelectorAll('.path-card').forEach(card=>{card.addEventListener('click',()=>alert(`分析路径: ${card.querySelector('.path-title')?.innerText} 展开详细下钻`));});

    // 经营概览渠道筛选联动
    document.getElementById("overviewChannelSelect").addEventListener("change", handleOverviewChannelChange);

    // ========================= 初始化 =========================
    renderOperationKpis();
    renderRegionTable('全部');
    renderExpandableBusinessTable();
    renderConversionModule();