$(function () {
    $('input[name="tasktype"]').change(function () {
        var val = $(this).val();
        console.log(val);
        if (val == '2tasks') {
            //initBarChart();
            $('#chart5Tasks').hide();
            $('#chart2Tasks').show();
        } else {
            //initRadarChart();
            $('#chart2Tasks').hide();
            $('#chart5Tasks').show();
        }
    });

    // モック固有の初期処理
    initBarChart();
    initRadarChart();
    $('input[name="tasktype"][value="2tasks"]').click();
    //$('input[name="tasktype"][value="2tasks"]').prop('checked', true);
});