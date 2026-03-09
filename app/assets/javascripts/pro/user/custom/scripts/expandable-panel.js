var expandablePanel = function () {
    'use strict';
    // パネルのヘッダー領域全体を expandable 対象に
    var handleExpandablePanel = function () {
        $('#expandable-panel')
            .on('click', function (e) {
                var $trigger = $('#expand-trigger');
                if ($trigger.hasClass('expand')) {
                    $trigger.removeClass('expand');
                    $trigger.addClass('collapse');
                } else {
                    $trigger.removeClass('collapse');
                    $trigger.addClass('expand');
                }
                $('#expandable-panel-body').slideToggle('fast');
                return false;
            })
    }
    return {
        init: function () {
            handleExpandablePanel();
        }
    };
}();
jQuery(document).ready(function () {
    expandablePanel.init();
});