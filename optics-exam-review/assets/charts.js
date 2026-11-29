// assets/charts.js
(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();

  var el = document.getElementById('chart-chapters');
  if (!el || typeof echarts === 'undefined') return;

  var chart = echarts.init(el, null, { renderer: 'svg' });

  var chapters = [
    '第1章\n干涉',
    '第2章\n衍射',
    '第3章\n几何光学',
    '第4章\n光学仪器',
    '第5章\n偏振',
    '第6章\n吸收散射色散',
    '第8章\n现代光学'
  ];
  var scores = [19, 18, 21, 8, 20, 12, 2];

  chart.setOption({
    animation: false,
    grid: { left: 78, right: 58, top: 12, bottom: 26 },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      appendToBody: true,
      backgroundColor: '#fffdf7',
      borderColor: rule,
      textStyle: { color: ink, fontFamily: 'Noto Sans CJK SC, sans-serif', fontSize: 12 },
      formatter: function (params) {
        var p = params[0];
        return p.name + '<br/>粗略分值：<b>' + p.value + ' 分</b>';
      }
    },
    xAxis: {
      type: 'value',
      max: 24,
      axisLabel: {
        color: muted,
        fontFamily: 'Crimson Pro, Noto Sans CJK SC, sans-serif',
        fontSize: 12,
        formatter: '{value}'
      },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } }
    },
    yAxis: {
      type: 'category',
      inverse: true,
      data: chapters,
      axisLabel: {
        color: ink,
        fontFamily: 'Noto Sans CJK SC, sans-serif',
        fontSize: 11.5,
        lineHeight: 16
      },
      axisLine: { show: false },
      axisTick: { show: false }
    },
    series: [
      {
        name: '粗略分值',
        type: 'bar',
        data: scores,
        barWidth: 18,
        itemStyle: {
          borderRadius: [0, 4, 4, 0],
          color: function (p) {
            return p.dataIndex % 2 === 0 ? accent : accent2;
          }
        },
        label: {
          show: true,
          position: 'right',
          color: ink,
          fontFamily: 'Crimson Pro, Noto Sans CJK SC, sans-serif',
          fontSize: 14,
          fontWeight: 'bold',
          formatter: '{c} 分'
        }
      }
    ]
  });

  window.addEventListener('resize', function () {
    chart.resize();
  });
})();
