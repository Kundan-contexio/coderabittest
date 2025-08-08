'use strict';

document.addEventListener('DOMContentLoaded', function (e) {
  let cardColor, labelColor, headingColor, borderColor, legendColor, fontFamily;

  cardColor = config.colors.cardColor;
  labelColor = config.colors.textMuted;
  legendColor = config.colors.bodyColor;
  headingColor = config.colors.headingColor;
  borderColor = config.colors.borderColor;
  fontFamily = config.fontFamily;



Highcharts.chart('sentimental', {
    chart: {
        type: 'bar', // Changed from 'column' to 'bar'
        backgroundColor: cardColor
    },
    title: {
        text: 'Score for Sentimental Analysis of Reviews by Brands',
        align: 'left',
        style: {
            color: headingColor, // Replace with your desired color
            fontFamily:fontFamily
        }
    },
    xAxis: {
        lineColor: borderColor,       // Axis line color
        tickColor: borderColor,       // Tick mark color
        gridLineColor: borderColor,   // Grid line color
        categories: ['Redmi'],
        title: {
            text: null
        }
    },
    yAxis: {
        min: 0,
        lineColor: borderColor,      // Axis line color
        tickColor: borderColor,       // Tick mark color
        gridLineColor: borderColor,   // Grid line color
        title: {
            text: ''
        },
        stackLabels: {
            enabled: true
        }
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
        pointFormat: '{series.name}: {point.y}<br/>Total: {point.stackTotal}'
    },
    plotOptions: {
        bar: { // Changed from column to bar
            stacking: 'normal',
            dataLabels: {
                enabled: true
            }
        }
    },
    series: [{
        name: 'Positive',
        data: [20],
        color: '#28a745' // Green
    }, {
        name: 'Neutral',
        data: [7],
        color: '#ffc107' // Yellow
    }, {
        name: 'Negative',
        data: [3],
        color: '#dc3545' // Red
    }]
});
});