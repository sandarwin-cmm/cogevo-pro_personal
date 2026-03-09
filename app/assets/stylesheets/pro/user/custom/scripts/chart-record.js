var chartjs = function () {

    Chart.defaults.global.defaultFontSize = 14;
    Chart.defaults.global.defaultFontFamily = "'Open Sans'"

    var initRadarChart = function () {

        var data = {
            labels: ['計画力', '記憶力', '注意力', '見当識', '空間認識力'],
            datasets: [{
                // red
                label: "現在",
                backgroundColor: nkBgRedAA,
                borderColor: nkRedAA,
                pointBackgroundColor: nkRedAA,
                pointBorderColor: "#fff",
                pointHoverBackgroundColor: "#fff",
                pointHoverBorderColor: nkBgRedAA,
                data: [180, 210, 100, 135, 150]
            // }, {
            //     // blue
            //     label: "全体",
            //     backgroundColor: nkBgBlueAA,
            //     borderColor: nkBlueAA,
            //     pointBackgroundColor: nkBlueAA,
            //     pointBorderColor: "#fff",
            //     pointHoverBackgroundColor: "#fff",
            //     pointHoverBorderColor: nkBgBlueAA,
            //     data: [100, 200, 137, 165, 180]
            }, {
                // green
                label: "3ヶ月前",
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

    var initLineChartCategory = function () {

        var data = {
            labels: ['2016-07-01', '2016-07-02', '2016-07-03', '2016-07-04', '2016-07-05'],
            datasets: [{
                label: '計画力',
                borderColor: nkGreyAA,
                pointBackgroundColor: nkGreyAA,
                pointHoverBorderColor: "#fff",
                fill: false,
                tension: 0,
                data: [180, 230, 148, 219, 150]
            }, {
                label: '記憶力',
                borderColor: nkRedAA,
                pointBackgroundColor: nkRedAA,
                pointHoverBorderColor: "#fff",
                fill: false,
                tension: 0,
                data: [156, 245, 120, 148, 129]
            }, {
                label: '注意力',
                borderColor: nkGreenAA,
                pointBackgroundColor: nkGreenAA,
                pointHoverBorderColor: "#fff",
                fill: false,
                tension: 0,
                data: [50, 179, 57, 260, 178]
            }, {
                label: '見当識',
                borderColor: nkBlueAA,
                pointBackgroundColor: nkBlueAA,
                pointHoverBorderColor: "#fff",
                fill: false,
                tension: 0,
                data: [90, 198, 230, 170, 200]
            }, {
                label: '空間認識力',
                borderColor: nkPurpleAA,
                pointBackgroundColor: nkPurpleAA,
                pointHoverBorderColor: "#fff",
                fill: false,
                tension: 0,
                data: [200, 78, 126, 111, 90]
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

        var canvas = $('#line-chart-category');
        var chart = new Chart(canvas, {
            type: 'line',
            data: data,
            options: options
        });
    }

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
            initRadarChart();
            initLineChartCategory();
            initLineChartTask();
        }
    };

}();

jQuery(document).ready(function () {
    chartjs.init();
});