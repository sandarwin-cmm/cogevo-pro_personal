(function ($) {
    'use strict';

    $('#update-contract').click(function (e) {
        e.preventDefault();
        alert('プランが変更されました。');
    });
    
    $('#save-card').click(function (e) {
        e.preventDefault();
        var form = $('#register-card');
        if (form.validate().form()) {

            // TODO: confirmいれると非表示が遅れる
            $('.alert-danger', form).hide();
            if (confirm('新しく入力されたカード情報を認証します。認証に成功すると前月分のXXXX円が決済されます。決済処理を進めてよろしいですか？') == true) {
                alert('カード情報が更新され前月分のXXXX円が正常に決済されました。');
                window.location.href = 'payment-method.html';
            }
        }
    });

    $('#delete-card').click(function (e) {
        e.preventDefault();
        if (confirm('登録されているクレジットカード情報を削除してもよろしいですか？')){
            alert('クレジットカード情報が削除されました。');
        }
    });
    
}).apply(this, [jQuery]);