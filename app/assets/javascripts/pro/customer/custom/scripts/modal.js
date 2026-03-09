(function ($) {

    'use strict';

    var getCheckedRowsCount = function () {
        // モック向けのダミー処理。本番アプリではページをまたがるチェック項目を
        // 基準に処理する必要がある。
        var table = $('#datatable-user').dataTable();
        var rows = $(table.$('input[type="checkbox"]').map(function () {
            return $(this).prop("checked") ? $(this).closest('tr') : null;
        }));
        return rows.length;
    }

    /*
    Modal with CSS animation
    */
    $('.modal-with-zoom-anim').magnificPopup({
        type: 'inline',
        fixedContentPos: false,
        fixedBgPos: true,
        overflowY: 'auto',
        closeBtnInside: true,
        preloader: true,
        midClick: true,
        removalDelay: 200,
        mainClass: 'my-mfp-zoom-in',
        modal: true,
    });

    var canContinue = false;
    $('.modal-with-zoom-anim.bulk-change-group').magnificPopup({
        type: 'inline',
        fixedContentPos: false,
        fixedBgPos: true,
        overflowY: 'auto',
        closeBtnInside: true,
        preloader: true,
        midClick: true,
        removalDelay: 200,
        mainClass: 'my-mfp-zoom-in',
        modal: true,
        callbacks: {
            beforeOpen: function () {
                // モック向けのダミー処理。本番アプリではチェックされている要素に
                // 「本登録」が含まれているかどうかの判定することを想定。
                var checkedRowsCount = getCheckedRowsCount();
                if (checkedRowsCount == 0) {
                    alert('チェックマークを1つ以上付けてください。');
                    canContinue = false;
                } else {
                    canContinue = (checkedRowsCount != 2);
                    if (!canContinue) {
                        alert('チェックマークが付加された利用者の中に「仮登録」の利用者が含まれているため一括変更できません。「仮登録」の利用者のチェックマークを外して再度実行してください。');
                    }
                }
            },
            open: function () {
                if (!canContinue) {
                    $.magnificPopup.close();
                }
            },
        }
    });

    var canChangeStatus = false;
    $('.modal-with-zoom-anim.bulk-change-status').magnificPopup({
        type: 'inline',
        fixedContentPos: false,
        fixedBgPos: true,
        overflowY: 'auto',
        closeBtnInside: true,
        preloader: true,
        midClick: true,
        removalDelay: 200,
        mainClass: 'my-mfp-zoom-in',
        modal: true,
        callbacks: {
            beforeOpen: function () {
                // モック向けのダミー処理。本番アプリではチェックされている要素に
                // 「本登録」が含まれているかどうかの判定することを想定。
                var checkedRowsCount = getCheckedRowsCount();
                if (checkedRowsCount == 0) {
                    alert('チェックマークを1つ以上付けてください。');
                    canContinue = false;
                } else {
                    canContinue = (checkedRowsCount != 2);
                    if (!canContinue) {
                        alert('チェックマークが付加された利用者の中に「本登録」の利用者が含まれているため一括変更できません。「本登録」の利用者のチェックマークを外して再度実行してください。');
                    }
                }
            },
            open: function () {
                if (!canContinue) {
                    $.magnificPopup.close();
                }
            },
        }
    });

    $('.modal-with-zoom-anim.bulk-delete').magnificPopup({
        type: 'inline',
        fixedContentPos: false,
        fixedBgPos: true,
        overflowY: 'auto',
        closeBtnInside: true,
        preloader: true,
        midClick: true,
        removalDelay: 200,
        mainClass: 'my-mfp-zoom-in',
        modal: true,
        callbacks: {
            beforeOpen: function () {
                // モック向けのダミー処理。本番アプリではチェックされている要素に「本登録」が
                // 含まれているかどうかの判定することを想定。
                var checkedRowsCount = getCheckedRowsCount();
                if (checkedRowsCount == 0) {
                    alert('チェックマークを1つ以上付けてください。');
                    canContinue = false;
                } else {
                    canContinue = (checkedRowsCount != 2);
                    if (!canContinue) {
                        alert('チェックマークが付加された利用者の中に「本登録」の利用者が含まれているため一括削除できません。「本登録」の利用者は個別に削除してください。');
                    }
                }
            },
            open: function () {
                if (!canContinue) {
                    $.magnificPopup.close();
                }
            },
        }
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

    var $globalAlertSuccess = $('.page-content>.alert-success');
    var $globalAlertDanger = $('.page-content>.alert-danger');
    var $modalAlertDanger = $('.modal-wrapper>.alert-danger-modal');

    var hideAlerts = function () {
        $globalAlertSuccess.hide();
        $globalAlertDanger.hide();
        $modalAlertDanger.hide();
    }

    // index.html
    $(document).on('click', '.modal-goto-list', function (e) {
        e.preventDefault();
        $.magnificPopup.close();
        window.location.href = '../user/index.html';
    });

    // group/index.html
    $(document).on('click', '.modal-delete-group', function (e) {
        e.preventDefault();
        hideAlerts();
        if ($('#password').val() == 'B^eeaige7a') {
            $.magnificPopup.close();
            $globalAlertSuccess.children('span').html(toAlertMessage('fa-check', 'グループ「けやき」を削除しました。'));
            $globalAlertSuccess.slideDown('fast');
        } else {
            $modalAlertDanger.children('span').html(toAlertMessage('fa-exclamation-circle', 'パスワードが一致しません。'));
            $modalAlertDanger.slideDown('fast');
            $('#password').closest('.form-group').addClass('has-error');
        }
    });

    // user/index.html
    $(document).on('click', '.modal-change-group', function (e) {
        e.preventDefault();
        hideAlerts();
        $.magnificPopup.close();
        var newGroup = $('.select2').val();
        $globalAlertSuccess.children('span').html(toAlertMessage('fa-check', 'チェックマークをつけた利用者の所属グループを「' + newGroup + '」に一括変更しました。'));
        $globalAlertSuccess.slideDown('fast');
    });
    $(document).on('click', '.modal-change-user-status', function (e) {
        e.preventDefault();
        hideAlerts();
        $.magnificPopup.close();
        var newGroup = $('.select2').val();
        $globalAlertSuccess.children('span').html(toAlertMessage('fa-check', 'チェックマークをつけた利用者を「本登録」に一括変更し、所属グループを「' + newGroup + '」に一括変更しました。'));
        $globalAlertSuccess.slideDown('fast');
    });
    $(document).on('click', '.modal-bulk-delete-user', function (e) {
        e.preventDefault();
        hideAlerts();
        if ($('#passwordBulkdelete').val() == 'B^eeaige7a') {
            $.magnificPopup.close();
            $globalAlertSuccess.children('span').html(toAlertMessage('fa-check', 'チェックマークをつけた利用者を一括削除しました。'));
            $globalAlertSuccess.slideDown('fast');
        } else {
            $modalAlertDanger.children('span').html(toAlertMessage('fa-exclamation-circle', 'パスワードが一致しません。'));
            $modalAlertDanger.slideDown('fast');
            $('#passwordBulkdelete').closest('.form-group').addClass('has-error');
        }
    });
    $(document).on('click', '.modal-delete-user', function (e) {
        e.preventDefault();
        hideAlerts();
        if ($('#password').val() == 'B^eeaige7a') {
            $.magnificPopup.close();
            $globalAlertSuccess.children('span').html(toAlertMessage('fa-check', '利用者「柴田照生」を削除しました'));
            $globalAlertSuccess.slideDown('fast');
        } else {
            $modalAlertDanger.children('span').html(toAlertMessage('fa-exclamation-circle', 'パスワードが一致しません。'));
            $modalAlertDanger.slideDown('fast');
            $('#password').closest('.form-group').addClass('has-error');
        }
    });

    // transfer/index.html
    $(document).on('click', '.modal-change-status', function (e) {
        e.preventDefault();
        hideAlerts();
        $.magnificPopup.close();
        var newStatus = $('input[name="radioTransfer"]:checked').parent().text().trim();
        $globalAlertSuccess.children('span').html(toAlertMessage('fa-check', 'チェックマークをつけた利用者の移籍状態を「' + newStatus + '」に一括変更しました。'));
        $globalAlertSuccess.slideDown('fast');
    });
    $(document).on('click', '.modal-publish-code', function (e) {
        e.preventDefault();
        hideAlerts();
        $.magnificPopup.close();
        $globalAlertSuccess.children('span').html(toAlertMessage('fa-check', '移籍コードを発行しました。'));
        $globalAlertSuccess.slideDown('fast');
    });
    $(document).on('click', '.modal-delete-code', function (e) {
        e.preventDefault();
        hideAlerts();
        $.magnificPopup.close();
        $globalAlertSuccess.children('span').html(toAlertMessage('fa-check', '移籍コードを破棄しました。'));
        $globalAlertSuccess.slideDown('fast');
    });

    // setting/device.html
    $(document).on('click', '.modal-release-device', function (e) {
        e.preventDefault();
        hideAlerts();
        $.magnificPopup.close();
        $globalAlertSuccess.children('span').html(toAlertMessage('fa-check', 'デバイスの登録を解除しました。いったんログアウトして再度ログインしてください。'));
        $globalAlertSuccess.slideDown('fast');
    });

    // login/agreement.html
    $(document).on('click', '.modal-submit-agree', function (e) {
        e.preventDefault();
        $.magnificPopup.close();
        window.location.href = '../../user/index.html';
    });
    $(document).on('click', '.modal-back-login', function (e) {
        e.preventDefault();
        $.magnificPopup.close();
        window.location.href = 'login.html';
    });

}).apply(this, [jQuery]);