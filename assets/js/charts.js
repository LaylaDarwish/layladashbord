var options = {

  colors: ['#4F7DF3', '#2CB5A5', '#F4A261'],


          series: [{
          name: 'الوظائف المتاحة',
          data: [45, 55, 29, 43, 37, 58, 25, 60, 75]
        }, {
          name: 'عدد المتقدمين',
          data: [76, 85, 49, 98, 87, 105, 91, 97, 135]
        }, {
          name: 'الوظائف المغلقة',
          data: [30, 41, 15, 26, 20, 48, 13, 53, 41]
        }],
          chart: {
          type: 'bar',
          height: 350
        },
        plotOptions: {
          bar: {
            horizontal: false,
            columnWidth: '55%',
            borderRadius: 5,
            borderRadiusApplication: 'end'
          },
        },
        dataLabels: {
          enabled: false
        },
        stroke: {
          show: true,
          width: 2,
          colors: ['transparent']
        },
        xaxis: {
          categories: ['تقنية المعلومات', 'التسويق', 'الموارد البشرية', 'المالية', 'التصميم', 'خدمة العملاء', 'البرمجة', 'التدريس', 'الخدمات'],
        },
        yaxis: {
          min: 0,
          max: 140,
          tickAmount: 7,
          title: {
            text: ' (العدد)'
          }
        },
        fill: {
          opacity: 1
        },
        tooltip: {
          y: {
            formatter: function (val) {
              return " " + val + " العدد"
            }
          }
        }
        };

        var chart = new ApexCharts(document.querySelector("#chart"), options);
        chart.render();



        var options = {
          series: [44, 28, 16, 21, 11],
          chart: {
          width: 500,
          type: 'pie',
        },
        labels: ['وظائف مفتوحة', 'قيد المراجعة', 'وظائف جارية', 'وظائف مكتملة', 'وظائف مغلقة'],
        responsive: [{
          breakpoint: 480,
          options: {
            chart: {
              width: '100%',
            },
            legend: {
              position: 'bottom'
            }
          }
        }]
        };

        var chart = new ApexCharts(document.querySelector("#chart1"), options);
        chart.render();
      
      
    
      
      
    