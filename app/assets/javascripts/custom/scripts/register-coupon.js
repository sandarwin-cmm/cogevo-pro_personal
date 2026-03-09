(function ($) {
    'use strict';

    $('#register-coupon').click(function (e) {
        e.preventDefault();
        alert('共通コードが登録されました。');
        window.location.href = 'coupon.html';
    });

}).apply(this, [jQuery]);