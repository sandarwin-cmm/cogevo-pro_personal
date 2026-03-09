/*
Name: 			UI Elements / Modals - Examples
Written by: 	Okler Themes - (http://www.okler.net)
Theme Version: 	1.5.2
*/

(function($) {

    'use strict';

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
    $(document).on('click', '.modal-dismiss', function(e) {
        e.preventDefault();
        $.magnificPopup.close();
    });

    /*
    Modal Confirm
    */

    $(document).on('click', '.modal-confirm-accept', function(e) {
        e.preventDefault();
        $.magnificPopup.close();

        toastr.options = {
            closeButton: true,
            showHideTransition: 'slide',
            positionClass: 'toast-top-right',
            onclick: null
        };
        var $toast = toastr['success']('新しいクーポンコードを登録しました。以前のクーポンコードは破棄されます。', ''); // Wire up an event handler to a button in the toast, if it exists
    });

    $(document).on('click', '.modal-confirm-delete', function(e) {
        e.preventDefault();
        $.magnificPopup.close();

        var $success = $('.alert-success');
        var $error = $('.alert-danger');

        $success.slideDown('fast');
        $error.hide();

        var message = '共通コードを破棄しました。';
        $success.children('span').html(toAlertMessage('fa-check', message));

        // toastr.options = {
        //     closeButton: true,
        //     showHideTransition: 'slide',
        //     positionClass: 'toast-top-right',
        //     onclick: null
        // };
        // var $toast = toastr['success']('クーポンコードを破棄しました。', ''); // Wire up an event handler to a button in the toast, if it exists
    });

    // $(document).on('click', '.modal-delete-referral-code', function(e) {
    //     e.preventDefault();
    //     $.magnificPopup.close();

    //     toastr.options = {
    //         closeButton: true,
    //         showHideTransition: 'slide',
    //         positionClass: 'toast-top-right',
    //         onclick: null
    //     };
    //     var $toast = toastr['success']('クーポンコード「UK9VP325」を削除しました。', ''); // Wire up an event handler to a button in the toast, if it exists
    // });

    // $(document).on('click', '#modal-change-refcode', function(e) {
    //     e.preventDefault();
    //     $.magnificPopup.close();

    //     toastr.options = {
    //         closeButton: true,
    //         showHideTransition: 'slide',
    //         positionClass: 'toast-top-right',
    //         onclick: null
    //     };
    //     var $toast = toastr['success']('クーポンコード「UK9VP325」の割引率を変更しました。', ''); // Wire up an event handler to a button in the toast, if it exists
    // });

    // $(document).on('click', '.modal-confirm-delete-account', function(e) {
    //     e.preventDefault();
    //     $.magnificPopup.close();

    //     toastr.options = {
    //         closeButton: true,
    //         showHideTransition: 'slide',
    //         positionClass: 'toast-top-right',
    //         onclick: null
    //     };
    //     var $toast = toastr['success']('柴田満さんのアカウントを削除しました。', ''); // Wire up an event handler to a button in the toast, if it exists
    // });

    // $(document).on('click', '.modal-confirm-delete', function (e) {
    // 	e.preventDefault();
    // 	$.magnificPopup.close();
    // 	$('#alert').after('<div id="alert" name="alert" class="alert alert-success"><button type="button" class="close" data-dismiss="alert" aria-hidden="true">×</button><span id="alert-message"><a href="javascript:;">ユーデジタル製薬</a> の廃止を申請しました。</span></div>');
    // });

    // $(document).on('click', '.modal-confirm-cancel', function (e) {
    // 	e.preventDefault();
    // 	$.magnificPopup.close();
    // 	$('#alert').after('<div id="alert" name="alert" class="alert alert-success"><button type="button" class="close" data-dismiss="alert" aria-hidden="true">×</button><span id="alert-message"><a href="javascript:;">ユーデジタル製薬</a> の申請を取り消しました。</span></div>');
    // });
}).apply(this, [jQuery]);