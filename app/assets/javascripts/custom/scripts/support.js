(function($) {

    'use strict';

    $('#accept-support').click(function (e) {
        e.preventDefault();
        alert('「医療法人財団ひまわり」がサポートすることを許可しました。');
        window.location.href = 'supporter.html';
    });
    $('#edit-support').click(function (e) {
        e.preventDefault();
        alert('「医療法人財団ひまわり」に対するデータ開示範囲を変更しました。');
        window.location.href = 'supporter.html';
    });

}).apply(this, [jQuery]);