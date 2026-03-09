(function ($) {
    'use strict';
    $('#printRecord').on('click', function () {
        $('#recordSummary').removeClass('no-print');
        $('#recordTransition').removeClass('no-print');
        $('#recordHistory').addClass('no-print');
        window.print();
    });
    $('#printHistory').on('click', function () {
        $('#recordSummary').addClass('no-print');
        $('#recordTransition').addClass('no-print');
        $('#recordHistory').removeClass('no-print');
        window.print();
    });
}).apply(this, [jQuery]);