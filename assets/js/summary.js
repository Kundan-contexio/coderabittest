/**
 * Dashboard eCommerce
 */

'use strict';

document.addEventListener('DOMContentLoaded', function (e) {
  let cardColor, labelColor, headingColor, borderColor, legendColor, fontFamily;

  cardColor = config.colors.cardColor;
  labelColor = config.colors.textMuted;
  legendColor = config.colors.bodyColor;
  headingColor = config.colors.headingColor;
  borderColor = config.colors.borderColor;
  fontFamily = config.fontFamily;

  // Donut Chart Colors
  const chartColors = {
    donut: {
      series1: '#24B364',
      series2: '#53D28C',
      series3: '#7EDDA9',
      series4: '#A9E9C5'
    }
  };

  // Discoverability Radial Bar Chart Start //


  const DiscoverabilityRadialChart = document.querySelector('#Discoverability'),
  DiscoverabilityRadialChartConfig = {
      chart: {
        height: 360,
        sparkline: {
          enabled: true
        },
        parentHeightOffset: 0,
        type: 'radialBar'
      },
      colors: [config.colors.warning],
      series: [78],
      plotOptions: {
        radialBar: {
          offsetY: 0,
          startAngle: -90,
          endAngle: 90,
          hollow: {
            size: '65%'
          },
          track: {
            strokeWidth: '100%',
            background: borderColor
          },
          dataLabels: {
            name: {
              show: false
            },
            value: {
              fontSize: '24px',
              color: headingColor,
              fontWeight: 500,
              offsetY: -5
            }
          }
        }
      },
      grid: {
        show: false,
        padding: {
          bottom: 5
        }
      },
      stroke: {
        lineCap: 'round'
      },
      labels: ['Progress'],
      responsive: [
        {
          breakpoint: 1442,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                dataLabels: {
                  value: {
                    fontSize: '18px'
                  }
                },
                hollow: {
                  size: '60%'
                }
              }
            }
          }
        },
        {
          breakpoint: 1025,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                hollow: {
                  size: '65%'
                },
                dataLabels: {
                  value: {
                    fontSize: '18px'
                  }
                }
              }
            }
          }
        },
        {
          breakpoint: 769,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                hollow: {
                  size: '55%'
                }
              }
            }
          }
        },
        {
          breakpoint: 426,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                hollow: {
                  size: '65%'
                }
              }
            },
            dataLabels: {
              value: {
                offsetY: 0
              }
            }
          }
        },
        {
          breakpoint: 376,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                hollow: {
                  size: '60%'
                }
              }
            }
          }
        }
      ]
    };
  if (typeof DiscoverabilityRadialChart !== undefined && DiscoverabilityRadialChart !== null) {
    const expensesRadialChartrender = new ApexCharts(DiscoverabilityRadialChart, DiscoverabilityRadialChartConfig);
    expensesRadialChartrender.render();
  }

  // Discoverability Radial Bar Chart End //





  // ConsumerReactions Radial Bar Chart Start  // 

  const ConsumerReactionsRadialChart = document.querySelector('#ConsumerReactions'),
  ConsumerReactionsRadialChartConfig = {
      chart: {
        height: 360,
        sparkline: {
          enabled: true
        },
        parentHeightOffset: 0,
        type: 'radialBar'
      },
      colors: [config.colors.success],
      series: [90],
      plotOptions: {
        radialBar: {
          offsetY: 0,
          startAngle: -90,
          endAngle: 90,
          hollow: {
            size: '65%'
          },
          track: {
            strokeWidth: '100%',
            background: borderColor
          },
          dataLabels: {
            name: {
              show: false
            },
            value: {
              fontSize: '24px',
              color: headingColor,
              fontWeight: 500,
              offsetY: -5
            }
          }
        }
      },
      grid: {
        show: false,
        padding: {
          bottom: 5
        }
      },
      stroke: {
        lineCap: 'round'
      },
      labels: ['Progress'],
      responsive: [
        {
          breakpoint: 1442,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                dataLabels: {
                  value: {
                    fontSize: '18px'
                  }
                },
                hollow: {
                  size: '60%'
                }
              }
            }
          }
        },
        {
          breakpoint: 1025,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                hollow: {
                  size: '65%'
                },
                dataLabels: {
                  value: {
                    fontSize: '18px'
                  }
                }
              }
            }
          }
        },
        {
          breakpoint: 769,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                hollow: {
                  size: '55%'
                }
              }
            }
          }
        },
        {
          breakpoint: 426,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                hollow: {
                  size: '65%'
                }
              }
            },
            dataLabels: {
              value: {
                offsetY: 0
              }
            }
          }
        },
        {
          breakpoint: 376,
          options: {
            chart: {
              height: 360
            },
            plotOptions: {
              radialBar: {
                hollow: {
                  size: '60%'
                }
              }
            }
          }
        }
      ]
    };
  if (typeof ConsumerReactionsRadialChart !== undefined && ConsumerReactionsRadialChart !== null) {
    const ConsumerReactionsRadialChartrender = new ApexCharts(ConsumerReactionsRadialChart, ConsumerReactionsRadialChartConfig);
    ConsumerReactionsRadialChartrender.render();
  }


  // ConsumerReactions Radial Bar Chart End  // 



    // QualityPresence Radial Bar Chart Start  // 

    const QualityPresenceRadialChart = document.querySelector('#QualityPresence'),
    QualityPresenceRadialChartConfig = {
        chart: {
          height: 360,
          sparkline: {
            enabled: true
          },
          parentHeightOffset: 0,
          type: 'radialBar'
        },
        colors: [config.colors.danger],
        series: [50],
        plotOptions: {
          radialBar: {
            offsetY: 0,
            startAngle: -90,
            endAngle: 90,
            hollow: {
              size: '65%'
            },
            track: {
              strokeWidth: '100%',
              background: borderColor
            },
            dataLabels: {
              name: {
                show: false
              },
              value: {
                fontSize: '24px',
                color: headingColor,
                fontWeight: 500,
                offsetY: -5
              }
            }
          }
        },
        grid: {
          show: false,
          padding: {
            bottom: 5
          }
        },
        stroke: {
          lineCap: 'round'
        },
        labels: ['Progress'],
        responsive: [
          {
            breakpoint: 1442,
            options: {
              chart: {
                height: 360
              },
              plotOptions: {
                radialBar: {
                  dataLabels: {
                    value: {
                      fontSize: '18px'
                    }
                  },
                  hollow: {
                    size: '60%'
                  }
                }
              }
            }
          },
          {
            breakpoint: 1025,
            options: {
              chart: {
                height: 360
              },
              plotOptions: {
                radialBar: {
                  hollow: {
                    size: '65%'
                  },
                  dataLabels: {
                    value: {
                      fontSize: '18px'
                    }
                  }
                }
              }
            }
          },
          {
            breakpoint: 769,
            options: {
              chart: {
                height: 360
              },
              plotOptions: {
                radialBar: {
                  hollow: {
                    size: '55%'
                  }
                }
              }
            }
          },
          {
            breakpoint: 426,
            options: {
              chart: {
                height: 360
              },
              plotOptions: {
                radialBar: {
                  hollow: {
                    size: '65%'
                  }
                }
              },
              dataLabels: {
                value: {
                  offsetY: 0
                }
              }
            }
          },
          {
            breakpoint: 376,
            options: {
              chart: {
                height: 360
              },
              plotOptions: {
                radialBar: {
                  hollow: {
                    size: '60%'
                  }
                }
              }
            }
          }
        ]
      };
    if (typeof QualityPresenceRadialChart !== undefined && QualityPresenceRadialChart !== null) {
      const QualityPresenceRadialChartRender = new ApexCharts(QualityPresenceRadialChart, QualityPresenceRadialChartConfig);
      QualityPresenceRadialChartRender.render();
    }
  
  
    // QualityPresence Radial Bar Chart End  // 
  

       // PerformanceInsights Radial Bar Chart Start  // 

       const PerformanceInsightsRadialChart = document.querySelector('#PerformanceInsights'),
       PerformanceInsightsRadialChartConfig = {
           chart: {
             height: 360,
             sparkline: {
               enabled: true
             },
             parentHeightOffset: 0,
             type: 'radialBar'
           },
           colors: [config.colors.success],
           series: [85],
           plotOptions: {
             radialBar: {
               offsetY: 0,
               startAngle: -90,
               endAngle: 90,
               hollow: {
                 size: '65%'
               },
               track: {
                 strokeWidth: '100%',
                 background: borderColor
               },
               dataLabels: {
                 name: {
                   show: false
                 },
                 value: {
                   fontSize: '24px',
                   color: headingColor,
                   fontWeight: 500,
                   offsetY: -5
                 }
               }
             }
           },
           grid: {
             show: false,
             padding: {
               bottom: 5
             }
           },
           stroke: {
             lineCap: 'round'
           },
           labels: ['Progress'],
           responsive: [
             {
               breakpoint: 1442,
               options: {
                 chart: {
                   height: 360
                 },
                 plotOptions: {
                   radialBar: {
                     dataLabels: {
                       value: {
                         fontSize: '18px'
                       }
                     },
                     hollow: {
                       size: '60%'
                     }
                   }
                 }
               }
             },
             {
               breakpoint: 1025,
               options: {
                 chart: {
                   height: 360
                 },
                 plotOptions: {
                   radialBar: {
                     hollow: {
                       size: '65%'
                     },
                     dataLabels: {
                       value: {
                         fontSize: '18px'
                       }
                     }
                   }
                 }
               }
             },
             {
               breakpoint: 769,
               options: {
                 chart: {
                   height: 360
                 },
                 plotOptions: {
                   radialBar: {
                     hollow: {
                       size: '55%'
                     }
                   }
                 }
               }
             },
             {
               breakpoint: 426,
               options: {
                 chart: {
                   height: 360
                 },
                 plotOptions: {
                   radialBar: {
                     hollow: {
                       size: '65%'
                     }
                   }
                 },
                 dataLabels: {
                   value: {
                     offsetY: 0
                   }
                 }
               }
             },
             {
               breakpoint: 376,
               options: {
                 chart: {
                   height: 360
                 },
                 plotOptions: {
                   radialBar: {
                     hollow: {
                       size: '60%'
                     }
                   }
                 }
               }
             }
           ]
         };
       if (typeof PerformanceInsightsRadialChart !== undefined && PerformanceInsightsRadialChart !== null) {
         const PerformanceInsightsRadialChartRender = new ApexCharts(PerformanceInsightsRadialChart, PerformanceInsightsRadialChartConfig);
         PerformanceInsightsRadialChartRender.render();
       }
     
     
       // PerformanceInsights Radial Bar Chart End  // 
    

});


