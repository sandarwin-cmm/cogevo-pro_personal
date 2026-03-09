var profileValidation = function() {

    var handlePersonalInfoValidation = function() {

        var $form = $('#personal-info-form');
        var $error = $('.alert-danger', $form);
        var $success = $('.alert-success', $form);

        $form.validate({
            errorElement: 'span', //default input error message container
            errorClass: 'help-block', // default input error message class
            focusInvalid: false, // do not focus the last invalid input
            rules: {
                name: {
                    required: true,
                },
                furigana: {
                    required: true,
                    hiragana: true,
                },
                zip: {
                    required: true,
                    rangelength: [7, 7],
                    number: true,
                },
                pref: {
                    required: true,
                },
                birthyear: {
                    required: true,
                },
                birthmonth: {
                    required: true,
                },
                birthdate: {
                    required: true,
                },
                followertype: {
                    required: true,
                }
            },
            messages: {
                zip:{
                    rangelength: "7桁の数字で入力してください。"
                },
                furigana:{
                    hiragana: "全角ひらがなで入力してください。"
                },
            },
            
            //display error alert on form submit   
            invalidHandler: function (event, validator) {
                $error.children('span').html(toAlertMessage('fa-exclamation-circle', '赤線部分のエラーを修正してください。'));
                $success.hide();
                $error.slideDown('fast');
                App.scrollTo($error, -200);
            },

            // hightlight error inputs
            highlight: function (element) {
                // set error class to the control group
                $(element).closest('.form-group').addClass('has-error');
            },

            success: function (label) {
                label.closest('.form-group').removeClass('has-error');
                label.remove();
            },

            errorPlacement: function (error, element) {
                if (element.is(':checkbox')) {
                    error.insertAfter(element.closest(".md-checkbox-list, .md-checkbox-inline, .checkbox-list, .checkbox-inline"));
                } else if (element.is(':radio')) {
                    error.insertAfter(element.closest(".md-radio-list, .md-radio-inline, .radio-list,.radio-inline"));
                } else {
                    error.insertAfter(element); // for other inputs, just perform default behavior
                }
            },

            submitHandler: function (form) {
                // モックでは動きを確認するためsubmitしない
                //form.submit(); // form validation success, call ajax form submit
                $success.slideDown('fast');
                $error.hide();

                var btnId = $('.form-actions>:submit').attr('id');
                $success.children('span').html(toAlertMessage('fa-check', '変更を保存しました。'));
                App.scrollTo($success, -200);
            }
        });
        $.validator.addMethod("hiragana", function (value, element) {
            return this.optional(element) || /^([ぁ-んー\s]+)$/.test(value);
        });
    }

    var handleEmailValidation = function() {

        var $form = $('#email-form');
        var $error = $('.alert-danger', $form);
        var $success = $('.alert-success', $form);

        $form.validate({
            errorElement: 'span', //default input error message container
            errorClass: 'help-block', // default input error message class
            focusInvalid: false, // do not focus the last invalid input
            rules: {
                newEmail: {
                    required: true,
                    email: true
                },
                newEmailConfirm: {
                    required: true,
                    equalTo: "#new-email"
                }
            },
            //display error alert on form submit   
            invalidHandler: function (event, validator) {
                $error.children('span').html(toAlertMessage('fa-exclamation-circle', '赤線部分のエラーを修正してください。'));
                $success.hide();
                $error.slideDown('fast');
                App.scrollTo($error, -200);
            },

            // hightlight error inputs
            highlight: function (element) {
                // set error class to the control group
                $(element).closest('.form-group').addClass('has-error');
            },

            success: function (label) {
                label.closest('.form-group').removeClass('has-error');
                label.remove();
            },

            errorPlacement: function (error, element) {
                if (element.is(':checkbox')) {
                    error.insertAfter(element.closest(".md-checkbox-list, .md-checkbox-inline, .checkbox-list, .checkbox-inline"));
                } else if (element.is(':radio')) {
                    error.insertAfter(element.closest(".md-radio-list, .md-radio-inline, .radio-list,.radio-inline"));
                } else {
                    error.insertAfter(element); // for other inputs, just perform default behavior
                }
            },

            submitHandler: function (form) {
                // モックでは動きを確認するためsubmitしない
                //form.submit(); // form validation success, call ajax form submit
                $success.slideDown('fast');
                $error.hide();

                var btnId = $('.form-actions>:submit').attr('id');
                $success.children('span').html(toAlertMessage('fa-check', '新しいメールアドレス宛てにメールを送信しました。メールに記載された内容に従いメールアドレスの変更を完了させてください。'));
                App.scrollTo($success, -200);
            }
        });
    }

    var handlePasswordValidation = function() {

        var $form = $('#password-form');
        var $error = $('.alert-danger', $form);
        var $success = $('.alert-success', $form);

        $form.validate({
            errorElement: 'span', //default input error message container
            errorClass: 'help-block', // default input error message class
            focusInvalid: false, // do not focus the last invalid input
            rules: {
                oldPassword: {
                    required: true,
                },
                newPassword: {
                    required: true,
                    pwcheck: true,
                    rangelength: [8, 16],
                },
                newPasswordConfirm: {
                    required: true,
                    equalTo: "#new-password"
                },
            },

            messages: {
                newPassword: {
                    pwcheck: "半角英小文字または大文字・数字をそれぞれ1文字含めてください。"
                },
            },

            //display error alert on form submit   
            invalidHandler: function (event, validator) {
                $error.children('span').html(toAlertMessage('fa-exclamation-circle', '赤線部分のエラーを修正してください。'));
                $success.hide();
                $error.slideDown('fast');
                App.scrollTo($error, -200);
            },

            // hightlight error inputs
            highlight: function (element) {
                // set error class to the control group
                $(element).closest('.form-group').addClass('has-error');
            },

            success: function (label) {
                label.closest('.form-group').removeClass('has-error');
                label.remove();
            },

            errorPlacement: function (error, element) {
                if (element.is(':checkbox')) {
                    error.insertAfter(element.closest(".md-checkbox-list, .md-checkbox-inline, .checkbox-list, .checkbox-inline"));
                } else if (element.is(':radio')) {
                    error.insertAfter(element.closest(".md-radio-list, .md-radio-inline, .radio-list,.radio-inline"));
                } else {
                    error.insertAfter(element); // for other inputs, just perform default behavior
                }
            },

            submitHandler: function (form) {
                // モックでは動きを確認するためsubmitしない
                //form.submit(); // form validation success, call ajax form submit
                $success.slideDown('fast');
                $error.hide();

                var btnId = $('.form-actions>:submit').attr('id');
                $success.children('span').html(toAlertMessage('fa-check', 'パスワードを変更しました。次回から新しいパスワードでログインできます。'));
                App.scrollTo($success, -200);
            }
        });

        $.validator.addMethod("pwcheck", function (value) {
            return /^(?=.*?[a-zA-Z])(?=.*?\d)[!-~]*$/.test(value);
        });
    }

    var handleTransferValidation = function() {

        var $form = $('#transfer-form');
        var $error = $('.alert-danger', $form);
        var $success = $('.alert-success', $form);

        $form.validate({
            errorElement: 'span', //default input error message container
            errorClass: 'help-block', // default input error message class
            focusInvalid: false, // do not focus the last invalid input
            rules: {
                transfercode: {
                    trcode: true,
                    required: false,
                },
            },

            messages: {
                transfercode:{
                    trcode: "ハイフンを含めた12桁のコードを入力してください。"
                },
            },
            
            //display error alert on form submit   
            invalidHandler: function (event, validator) {
                $error.children('span').html(toAlertMessage('fa-exclamation-circle', '赤線部分のエラーを修正してください。'));
                $success.hide();
                $error.slideDown('fast');
                App.scrollTo($error, -200);
            },

            // hightlight error inputs
            highlight: function (element) {
                // set error class to the control group
                $(element).closest('.form-group').addClass('has-error');
            },

            success: function (label) {
                label.closest('.form-group').removeClass('has-error');
                label.remove();
            },

            errorPlacement: function (error, element) {
                if (element.is(':checkbox')) {
                    error.insertAfter(element.closest(".md-checkbox-list, .md-checkbox-inline, .checkbox-list, .checkbox-inline"));
                } else if (element.is(':radio')) {
                    error.insertAfter(element.closest(".md-radio-list, .md-radio-inline, .radio-list,.radio-inline"));
                } else {
                    error.insertAfter(element); // for other inputs, just perform default behavior
                }
            },

            submitHandler: function (form) {
                // モックでは動きを確認するためsubmitしない
                //form.submit(); // form validation success, call ajax form submit
                $success.slideDown('fast');
                $error.hide();

                var btnId = $('.form-actions>:submit').attr('id');
                $success.children('span').html(toAlertMessage('fa-check', '記録データを引き継ぎました。'));
                App.scrollTo($success, -200);
            }
        });
        $.validator.addMethod("trcode", function (value, element) {
            // return this.optional(element) || /[A-Z]{3}-[A-Z]{3}-[0-9]{4}$/.test(value);
            return /[A-Z]{3}-[A-Z]{3}-[0-9]{4}$/.test(value);
        });
    }

    return {
        //main function to initiate the module
        init: function() {
            handlePersonalInfoValidation();
            handlePasswordValidation();
            handleEmailValidation();
            handleTransferValidation();
        }
    };
}();

jQuery(document).ready(function() {
    profileValidation.init();
});