/*
Name: 			UI Elements / Modals - Examples
Written by: 	Okler Themes - (http://www.okler.net)
Theme Version: 	1.5.2
*/

(function ($) {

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
    $(document).on('click', '.modal-dismiss', function (e) {
        e.preventDefault();
        $.magnificPopup.close();
    });

    /*
    Modal Confirm
    */

    // index.html
    $(document).on('click', '.modal-back-admin-namelist', function (e) {
        e.preventDefault();
        if ($('#password').val() == 'admin') {
            $.magnificPopup.close();
            // 管理者サイトから利用者サイトに来るときに認証情報を保持しておいて自動ログイン！？
            window.location.href = '../customer/index.html';
        } else {
            $('.alert-danger-modal>span').html(toAlertMessage('fa-exclamation-circle text-danger', 'パスワードが一致しません。'));
            $('.alert-danger-modal').slideDown('fast');
            $('#password').closest('.form-group').addClass('has-error');
        }
    });

    // login/*.html
    // one-point/*.html
    // support/*.html
    // task/*.html
    $(document).on('click', '.modal-back-admin', function (e) {
        e.preventDefault();
        if ($('#password').val() == 'admin') {
            $.magnificPopup.close();
            // 管理者サイトから利用者サイトに来るときに認証情報を保持しておいて自動ログイン！？
            window.location.href = '../../customer/index.html';
        } else {
            $('.alert-danger-modal>span').html(toAlertMessage('fa-exclamation-circle text-danger', 'パスワードが一致しません。'));
            $('.alert-danger-modal').slideDown('fast');
            $('#password').closest('.form-group').addClass('has-error');
        }
    });

    // one-point/start.html
    // task/index.html
    // login/agreement.html
    $(document).on('click', '.modal-back-list', function (e) {
        e.preventDefault();
        $.magnificPopup.close();
        window.location.href = '../login/login.html';
    });

    // login/agreement.html
    $(document).on('click', '.modal-submit-agree', function (e) {
        e.preventDefault();
        $.magnificPopup.close();
        window.location.href = '../one-point/start.html';
    });

    /*
    Enter Key Handling
     */

    // index.html
    $('#password').keypress(function (e) {
        if (e.which == 13) {
            $('.modal-back-admin-namelist').click();
            return false;
        }
    });

}).apply(this, [jQuery]);