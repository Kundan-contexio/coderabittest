'use strict';

document.addEventListener('DOMContentLoaded', function (e) {
  let cardColor, labelColor, headingColor, borderColor, legendColor, fontFamily;

  cardColor = config.colors.cardColor;
  labelColor = config.colors.textMuted;
  legendColor = config.colors.bodyColor;
  headingColor = config.colors.headingColor;
  borderColor = config.colors.borderColor;
  fontFamily = config.fontFamily;
  
  
  
  
  Highcharts.chart('bestseller', {
    chart: {
        type: 'bar', // Changed from 'column' to 'bar'
        backgroundColor: cardColor
    },
    title: {
        text: 'Avg Score for Best Seller Insights by Channels',
        align: 'left',
        style: {
            color: headingColor, // Replace with your desired color
            fontFamily:fontFamily
        }
    },
    xAxis: {
        lineColor: borderColor,      // Axis line color
        tickColor: borderColor,       // Tick mark color
        gridLineColor: borderColor,   // Grid line color
        categories: ['Redmi', 'Onepls'],

        title: {
            text: null
        }
    },
    yAxis: {
    visible: false
},
    legend: {
        align: 'left',
        x: 70,
        verticalAlign: 'top',
        y: 70,
        floating: true,
        backgroundColor:
            Highcharts.defaultOptions.legend.backgroundColor || 'white',
        borderColor: '#CCC',
        borderWidth: 1,
        shadow: false
    },
    tooltip: {
        headerFormat: '<b>{category}</b><br/>',
        pointFormat: '{series.name}: {point.y}%<br/>'
    },
    plotOptions: {
        bar: {
            stacking: 'normal',
            dataLabels: {
                enabled: true,
                formatter: function () {
                    return this.y + '%';
                }
            }
        }
    },
    series: [{
        name: 'Flipkart',
        data: [33, 22]
    }, {
        name: 'Amazon',
        data: [24, 33]
    }]
});
});