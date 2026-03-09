$(function () {
    // iPadで表示されたままになるためいったん取りやめ
    //$('[data-toggle="tooltip"]').tooltip();
    $('.clickable').on('click', function () {
        window.location.href = 'record.html';
    });
});