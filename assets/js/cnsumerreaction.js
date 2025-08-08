'use strict';

document.addEventListener('DOMContentLoaded', function (e) {
  let cardColor, labelColor, headingColor, borderColor, legendColor, fontFamily;

  cardColor = config.colors.cardColor;
  labelColor = config.colors.textMuted;
  legendColor = config.colors.bodyColor;
  headingColor = config.colors.headingColor;
  borderColor = config.colors.borderColor;
  fontFamily = config.fontFamily;

  Highcharts.chart('cnsumerreaction', {
    chart: {
      type: 'column',
      backgroundColor: cardColor,
      style: {
        fontFamily: fontFamily
      }
    },
    title: {
      text: 'Avg Score for Consumer Reaction',
      style: {
        color: headingColor
      }
    },
    subtitle: {
      style: {
        color: labelColor
      }
    },
    xAxis: {
      categories: ['10-09-2024', '11-09-2024', '12-09-2024', '13-09-2024', '14-09-2024', '15-09-2024'],
      crosshair: true,
      lineColor: borderColor,
      labels: {
        style: {
          color: labelColor
        }
      },
      title: {
        style: {
          color: labelColor
        }
      }
    },
    yAxis: {
      min: 0,
      title: {
        text: null // Hide title
      },
      labels: {
        format: '{value}%', // Show percentage symbol
        style: {
          color: labelColor
        }
      },
      gridLineColor: borderColor
    },
    tooltip: {
      valueSuffix: ' %',
      backgroundColor: cardColor,
      style: {
        color: headingColor
      }
    },
    legend: {
      itemStyle: {
        color: legendColor
      }
    },
    plotOptions: {
      column: {
        pointPadding: 0.2,
        borderWidth: 0
      }
    },
    series: [
      {
        name: 'Redmi',
        data: [20, 10, 30, 22, 24, 26]
      },
      {
        name: 'Samsung',
        data: [22, 33, 23, 14, 19, 15],
        color: '#88C243'
      }
    ]
  });
});
