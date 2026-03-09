function disableTenkey(isDisabled) {
    $(".tenkey-wrapper").find('a').each(function () {
        // Bootstrap disabled style
        $(this).addClass('disabled');
    });
}

(function ($) {
    'use strict';
    $('.tenkey').on('click', function () {
        var btnVal = $(this).text();
        var $birthday = $('#birthday');
        var $error = $('#login-form .alert-danger');
        var newVal = $birthday.val() + btnVal;

        // モック固有の疑似認証
        if (newVal == '1月1日') {
            disableTenkey(true);
            $birthday.val(newVal);
            $('.verified').html('<i class="fa fa-check-circle login success animated rubberBand"></i>');
            setInterval(function () {
                // animated終了(0.75s)を待ってから画面遷移
                //window.location.href = '../one-point/start.html';
                // AB0001C-171 同意フェーズ
                window.location.href = '../login/agreement.html';
            }, 1000);
        } else {
            if ($(this).attr('id') == 'retry') {
                $('.verified').html('');
                $error.slideUp('fast');
                $birthday.val('');
                $birthday.closest('.form-group').removeClass('has-error');
            } else {
                $birthday.val(newVal);

                // ログイン失敗表示を確認するための緩いチェック
                if (newVal.match(/\d{1,2}月\d{1,2}日/)) {
                    $('.verified').html('<i class="fa fa-exclamation-circle login fail animated shake"></i>');
                    $error.children('span').html(toAlertMessage('fa-exclamation-circle text-danger', '誕生日を間違えているようです。もう一度指定してください。'));
                    $error.slideDown('fast');
                    $birthday.closest('.form-group').addClass('has-error');
                }
            }
        }
    });

    $('.btn-login-from-home').on('click', function () {
        var btnVal = $(this).text();
        var $loginId = $('#loginId');
        var $error = $('#login-form .alert-danger');

        // モック固有の疑似認証
        if ($loginId.val() == 'abc123') {
            window.location.href = 'login.html';
        } else {
            // ログインID検証失敗表示を確認するための緩いチェック
            $error.children('span').html(toAlertMessage('fa-exclamation-circle text-danger', '入力されたログインIDは存在しませんでした。誤りがないかどうかご確認の上、再度試してみてください。'));
            $error.slideDown('fast');
            $loginId.closest('.form-group').addClass('has-error');
        }
    });

}).apply(this, [jQuery]);