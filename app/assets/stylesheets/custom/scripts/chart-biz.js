  // var clearCanvas = function (id) {
  //     var canvas = document.getElementById(id);
  //     var context = canvas.getContext('2d');
  //     context.clearRect(0, 0, canvas.width, canvas.height);    
  // }

  var initBarChart = function () {

      Chart.defaults.global.defaultFontSize = 14;
      Chart.defaults.global.defaultFontFamily = "'Lato'"

      var data = {
          labels: ['記憶力', '注意力'],
          datasets: [{
              backgroundColor: [nkRedAA, nkGreenAA],
              borderColor: [nkRedAA, nkGreenAA],
              data: [120, 180]
          }]
      }
      var options = {
          layout: {
              padding: {
                  top: -50,
                  bottom: -30,
              }
          },
          legend: {
              position: "bottom",
          },
          scales: {
              yAxes: [{
                  ticks: {
                      suggestedMax: 100,
                      suggestedMin: 0,
                      stepSize: 20,
                  }
              }]
          },
      }
      //clearCanvas('chart2Tasks');
      var canvas = $('#chart2Tasks');
      var chart = new Chart(canvas, {
          type: 'bar',
          data: data,
          options: options
      });
  };

  var initRadarChart = function () {

      Chart.defaults.global.defaultFontSize = 14;
      Chart.defaults.global.defaultFontFamily = "'Lato'"

      var data = {
          labels: ['計画力', '記憶力', '注意力', '見当識', '空間認識力'],
          datasets: [{
              label: "現在",
              pointBackgroundColor: [nkGreyAA, nkRedAA, nkGreenAA, nkBlueAA, nkPurpleAA],
              backgroundColor: 'transparent',
              borderColor: '#2466D1',
              pointHoverRadius: 16,
              pointRadius: 8,
              data: [160, 100, 180, 135, 150]
          }]
      }
      var options = {
          layout: {
              padding: {
                top: -100,
                bottom: -70,
              }
          },
          legend: {
              display: false,
              // position: "bottom",
          },
          scale: {
              pointLabels: {
                  fontSize: 14,
                  fontColor: '#000'
              },
              ticks: {
                  fontSize: 10,
                  beginAtZero: true,
                  maxTicksLimit: 5,
              }
          }
      }
      //clearCanvas('chart5Tasks');
      var canvas = $('#chart5Tasks');
      var chart = new Chart(canvas, {
          type: 'radar',
          data: data,
          options: options
      });
  };