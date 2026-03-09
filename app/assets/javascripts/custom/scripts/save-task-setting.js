(function($) {

    'use strict';

    var $success = $('.alert-success');

    $(document).on('click', '#save', function(e) {
        e.preventDefault();
        $.magnificPopup.close();

        $success.hide();
        $success.slideDown('fast');

        $success.children('span').html(toAlertMessage('fa-check', '変更を保存しました。'));
        App.scrollTo($success, -200);
    });
}).apply(this, [jQuery]);