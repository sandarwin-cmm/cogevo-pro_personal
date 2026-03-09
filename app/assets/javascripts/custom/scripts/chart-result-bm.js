var chartjs = function () {

    Chart.defaults.global.defaultFontSize = 14;
    Chart.defaults.global.defaultFontFamily = "'Open Sans'"

    var initRadarChart = function () {

        var data = {
            labels: ['計画力', '記憶力', '注意力', '見当識', '空間認識力'],
            datasets: [{
                // red
                label: "今回",
                backgroundColor: nkBgRedAA,
                borderColor: nkRedAA,
                pointBackgroundColor: nkRedAA,
                pointBorderColor: "#fff",
                pointHoverBackgroundColor: "#fff",
                pointHoverBorderColor: nkBgRedAA,
                data: [180, 210, 100, 135, 150]
            }]
        }
        var options = {
            legend: {
                position: "bottom",
            },
            scale: {
                pointLabels: {
                    fontSize: 14,
                },
                ticks: {
                    fontSize: 14,
                    beginAtZero: true,
                    stepSize: 1
                }
            }
        }
        var canvas = $('#radar-chart');
        var chart = new Chart(canvas, {
            type: 'radar',
            data: data,
            options: options
        });
    }

    return {
        //main function to initiate the module
        init: function () {
            initRadarChart();
        }
    };
}();

jQuery(document).ready(function () {
    chartjs.init();
});