(function ($) {

    'use strict';

    var $error = $('.alert-danger');
    var $success = $('.alert-success');

    /*
    Modal with CSS animation
    */
    $('.modal-with-zoom-anim').magnificPopup({
        type: 'inline',

        fixedContentPos: false,
        fixedBgPos: true,

        overflowY: 'auto',

        closeBtnInside: true,
        preloader: false,

        midClick: true,
        removalDelay: 200,
        mainClass: 'my-mfp-zoom-in',
        modal: true
    });

    /*
    Modal Dismiss
    */
    $(document).on('click', '.modal-dismiss', function (e) {
        e.preventDefault();
        $.magnificPopup.close();
    });

    /*
    Modal Confirm
    */

    $(document).on('click', '.modal-confirm-accept', function (e) {
        e.preventDefault();

        var form = $('#refcode-form');
        if (form.validate().form()) {
            $.magnificPopup.close();

            $success.hide();
            $success.slideDown('fast');
            $error.hide();

            $success.children('span').html(toAlertMessage('fa-check', '共通コードを登録しました。以前のクーポンコードは破棄されました。'));
            App.scrollTo($success, -200);
        }
    });

    $(document).on('click', '.modal-confirm-delete', function (e) {
        e.preventDefault();

        $.magnificPopup.close();

        $success.hide();
        $success.slideDown('fast');
        $error.hide();

        $success.children('span').html(toAlertMessage('fa-check', '共通コードを破棄しました。'));
        App.scrollTo($success, -200);
    });
}).apply(this, [jQuery]);