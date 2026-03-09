(function ($) {
    'use strict';

    // すべてモック固有の疑似処理です

    function showMessage(message) {
        var $success = $('.alert-success');
        $success.hide();
        $success.children('span').html(toAlertMessage('fa-check', message));
        $success.slideDown('fast');
    }

    function publishKey(message) {
        $('#apiKey').text("ABCDE-FGHIJK-123456-789012");
        showMessage(message);
        $('#copyApiKey').show();
    }

    $('#publishKey').click(function (e) {
        e.preventDefault();
        publishKey('APIキーを発行しました。');
    });
    $('.modal-renew-apikey').click(function (e) {
        // $(document).on('click', '.modal-renew-apikey', function (e) {
        e.preventDefault();
        $.magnificPopup.close();
        publishKey('APIキーを再発行しました。');
    });

    $('#copyApiKey').click(function (e) {
        var copyText = document.getElementById("apiKey");
        var textArea = document.createElement("textarea");
        textArea.value = copyText.textContent;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("Copy");
        textArea.remove();
        showMessage('APIキーをコピーしました');
    });

}).apply(this, [jQuery]);