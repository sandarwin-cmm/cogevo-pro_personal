var chartjs = function () {

    Chart.defaults.global.defaultFontSize = 14;
    Chart.defaults.global.defaultFontFamily = "'Open Sans'"

    var initLineChartTask = function () {

        var data = {
            labels: ['2016-07-01', '2016-07-02', '2016-07-03', '2016-07-04', '2016-07-05'],
            datasets: [{
                label: '視覚探索',
                borderColor: nkBlueAA,
                pointBackgroundColor: nkBlueAA,
                pointHoverBorderColor: "#fff",
                fill: false,
                tension: 0,
                data: [180, 230, 148, 219, 150]
            }, {
                label: '双子探し',
                borderColor: nkGreenAA,
                pointBackgroundColor: nkGreenAA,
                pointHoverBorderColor: "#fff",
                fill: false,
                tension: 0,
                data: [156, 245, 120, 148, 129]
            }, {
                label: 'ストップウォッチ',
                borderColor: nkRedAA,
                pointBackgroundColor: nkRedAA,
                pointHoverBorderColor: "#fff",
                fill: false,
                tension: 0,
                data: [50, 179, 57, 260, 178]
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

        var canvas = $('#line-chart-task');
        var chart = new Chart(canvas, {
            type: 'line',
            data: data,
            options: options
        });
    }

    return {
        //main function to initiate the module
        init: function () {
            initLineChartTask();
        }
    };
}();

jQuery(document).ready(function () {
    chartjs.init();
});