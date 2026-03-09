(function ($) {
    'use strict';

    $('#save').click(function (e) {
        e.preventDefault();
        alert('デザインが変更されました。トップ画面に移動すると、指定されたデザインに変わります。');
    });
    
}).apply(this, [jQuery]);