var validation = function () {

    var handle = function () {

        var $form = $('form');
        var $error = $('.alert-danger', $form);
        var $success = $('.alert-success', $form);

        $('#vefiry-code').click(function (e) {
            e.preventDefault();

            $error.hide();
            $success.hide();

            // モック固有の疑似認証
            var message = "";
            var next = "register-plan.html";
            var val = $('#code').val();
            if (val == 'GET-COGEVO') {
                next = "register-code-confirm.html";
            } else if (val == '1111-1111-1111-1111') {
                message = 'キャンペーンクーポンを認証できました。お客さまはCogEvo Personalを3カ月無料でお使いいただけます。';
            } else if (val == '') {
                // 持っていない場合は入力無しで進む
            } else {
                $error.children('span').html(toAlertMessage('fa-exclamation-circle', '共通コード/キャンペーンクーポンが認証できませんでした。入力内容に誤りがないかご確認ください。'));
                $success.hide();
                $error.slideDown('fast');
                App.scrollTo($error, -200);
                return;
            }
            if (message != '') {
                alert(message);
            }
            window.location.href = next;
        });
    }

    return {
        //main function to initiate the module
        init: function () {
            handle();
        }
    };
}();

jQuery(document).ready(function () {
    validation.init();
});