var chartjs = function () {

    Chart.defaults.global.defaultFontSize = 14;
    Chart.defaults.global.defaultFontFamily = "'Open Sans'"

    var initRadarChart = function () {

        var data = {
            labels: ['計画力', '記憶力', '注意力', '見当識', '空間認識力'],
            datasets: [{
                // red
                label: "グループ",
                backgroundColor: nkBgRedAA,
                borderColor: nkRedAA,
                pointBackgroundColor: nkRedAA,
                pointBorderColor: "#fff",
                pointHoverBackgroundColor: "#fff",
                pointHoverBorderColor: nkBgRedAA,
                data: [180, 210, 100, 135, 150]
            }, {
                // blue
                label: "全体",
                backgroundColor: nkBgBlueAA,
                borderColor: nkBlueAA,
                pointBackgroundColor: nkBlueAA,
                pointBorderColor: "#fff",
                pointHoverBackgroundColor: "#fff",
                pointHoverBorderColor: nkBgBlueAA,
                data: [100, 200, 137, 165, 180]
            }, {
                // green
                label: "全国",
                backgroundColor: nkBgGreenAA,
                borderColor: nkGreenAA,
                pointBackgroundColor: nkGreenAA,
                pointBorderColor: "#fff",
                pointHoverBackgroundColor: "#fff",
                pointHoverBorderColor: nkBgGreenAA,
                data: [156, 245, 120, 148, 129]
            }]
        }
        var options = {
            // default: {
            //     fontSize: 14,
            //     fontFamily: "'Open Sans'",
            // },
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