var UIBlockUI = function () {

    var handle = function () {

        var $alertSuccess = $('.form .alert-success');
        var $alertDanger = $('.form .alert-danger');
        // アラート隠す
        var hideAlerts = function () {
            $alertSuccess.hide();
            $alertDanger.hide();
        };
        // 成功アラート表示
        var showSuccessAlert = function (message) {
            $alertSuccess.children('span').html(toAlertMessage('fa-check', message));
            $alertSuccess.slideDown('fast');
        };
        // 失敗アラート表示
        var showDangerAlert = function (message) {
            $alertDanger.children('span').html(toAlertMessage('fa-warning', message));
            $alertDanger.slideDown('fast');
        };
        // コマンドの切り替え
        var setCommand = function (type) {
            switch (type) {
                case 0:
                    $('#validate').show();
                    $('#createBulk').hide();
                    break;
                case 1:
                    $('#validate').hide();
                    $('#createBulk').show();
                    break;
                default:
                    break;
            }
        };
        // 拡張子判定
        var isCsv = function (filename) {
            // Use a regular expression to trim everything before final dot
            var extension = filename.replace(/^.*\./, '');

            // Iff there is no dot anywhere in filename, we would have extension == filename,
            // so we account for this possibility now
            if (extension == filename) {
                extension = '';
            } else {
                // if there is an extension, we convert to lower case
                // (N.B. this conversion will not effect the value of the extension
                // on the file upload.)
                extension = extension.toLowerCase();
            }
            return (extension == 'csv');
        };
        // ファイル変更時
        $('input:file').change(function () {
            hideAlerts();
            setCommand(0);

            $('#validate').addClass('disabled');
            if (this.files.length == 0) {} else {
                if (isCsv($("input:file").val())) {
                    hideAlerts();
                    $('#validate').removeClass('disabled');
                } else {
                    hideAlerts();
                    showDangerAlert('CSV形式のファイルを指定してください。');
                }
            }
        });
        // 検証クリック時
        $('#validate').click(function () {

            $.blockUI.defaults.css = {
                padding: 30,
                margin: 0,
                width: '30%',
                top: '40%',
                left: '35%',
                textAlign: 'center',
                color: '#000',
                border: '1px solid #aaa',
                backgroundColor: '#fff',
                cursor: 'wait'
            };

            $.blockUI({
                baseZ: 9996, // 現在ヘッダー部分が9995
                message: '<img src="../assets/custom/img/loader.gif" height="40px" /><p>データに不整合がないかどうか検証しています。しばらくお待ちください。</p>',
            });
            window.setTimeout(function () {
                    hideAlerts();
                    if ($('#hasError').prop('checked')) {
                        hideAlerts();
                        showDangerAlert('エラーが発生しました。行50,列10の値をチェックしてください。修正が済んだら「ファイルの選択」をやり直してください。');
                    } else {
                        showSuccessAlert('登録の準備ができました。100人の利用者が一括登録されます。「一括登録」をクリックすると処理が始まります。');
                        setCommand(1);
                    }
                    App.unblockUI();
                },
                3000); // 3秒で閉じるのはモック固有。本番アプリではここで検証処理が走ると想定。
        });
        // 一括登録クリック時
        $('#createBulk').click(function () {
            $.blockUI.defaults.css = {
                padding: 30,
                margin: 0,
                width: '30%',
                top: '40%',
                left: '35%',
                textAlign: 'center',
                color: '#000',
                border: '1px solid #aaa',
                backgroundColor: '#fff',
                cursor: 'wait'
            };
            $.blockUI({
                baseZ: 9996, // 現在ヘッダー部分が9995
                message: '<img src="../assets/custom/img/loader.gif" height="40px" /><p>利用者を一括登録しています。しばらくお待ちください。処理が完了するまではリロードや画面移動をしないでください。</p>',
            });
            window.setTimeout(function () {
                    App.unblockUI();

                    hideAlerts();
                    showSuccessAlert('100人の利用者を一括登録しました。');
                    setCommand(0);
                },
                3000); // 3秒で閉じるのはモック固有。本番アプリではここで検証処理が走ると想定。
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
    UIBlockUI.init();
});