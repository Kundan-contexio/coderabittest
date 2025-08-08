'use strict';

document.addEventListener('DOMContentLoaded', function (e) {
  let cardColor, labelColor, headingColor, borderColor, legendColor, fontFamily;

  cardColor = config.colors.cardColor;
  labelColor = config.colors.textMuted;
  legendColor = config.colors.bodyColor;
  headingColor = config.colors.headingColor;
  borderColor = config.colors.borderColor;
  fontFamily = config.fontFamily;

  Highcharts.chart('Score', {
    chart: {
        type: 'areaspline',
        backgroundColor: cardColor
    },
    title: {
        text: 'Avg Search Ranking Score for Samsung',
        align: 'left',
        style: {
            color: headingColor,
            fontFamily: fontFamily
        }
    },
    legend: {
        itemStyle: {
          color: legendColor,
          fontFamily: fontFamily
        }
      },
    subtitle: {},
    xAxis: {
        categories: [
          'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
        ],
        accessibility: {
            rangeDescription: 'Range: Jan to Dec'
        },
        labels: {
            style: {
                color: labelColor,
                fontFamily: fontFamily
            }
        },
        lineColor: borderColor,
        tickColor: borderColor
    },
    yAxis: {
        title: {
            text: ''
        },
        labels: {
            style: {
                color: headingColor,
                fontFamily: fontFamily
            }
        },
        gridLineColor: borderColor
    },
    tooltip: {
        pointFormat: '{series.name} had stockpiled <b>{point.y:,.0f}</b><br/>in {point.category}'
    },
    plotOptions: {
        area: {
            marker: {
                enabled: false,
                symbol: 'circle',
                radius: 2,
                states: {
                    hover: {
                        enabled: true
                    }
                }
            }
        }
    },
    series: [{
        name: 'Samsung on Self',
        data: [2, 9, 13, 50, 2, 9, 13, 50, 2, 9, 13],
        color: '#00bad1' // 1
    }, {
        name: 'Samsung via Amazon',
        data: [2, 3, 4, 5, 12, 6, 5, 40, 20, 4, 12],
        color: '#7367f0' // 2
    }, {
        name: 'Samsung via Flipkart',
        data: [1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1],
        color: '#ff9f43' // 3
    }]
  });
});
