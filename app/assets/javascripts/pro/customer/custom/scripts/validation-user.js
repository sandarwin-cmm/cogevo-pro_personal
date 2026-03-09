var FormValidation = function () {

    var handleForm = function () {

        var $form = $('form');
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
                    hiragana: true,
                },
                nickname: {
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
            },
            messages: {
                furigana: {
                    hiragana: "全角ひらがなで入力してください。"
                },
            },

            // display error alert on form submit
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
                if (btnId == 'create') {
                    $success.children('span').html(toAlertMessage('fa-check', '新しい利用者「' + $('#name').val() + '」を登録しました。'));
                    App.scrollTo($success, -200);
                } else if (btnId == 'edit') {
                    $success.children('span').html(toAlertMessage('fa-check', '利用者の情報を変更しました。'));
                    App.scrollTo($success, -200);
                } else {}
            }
        });
        $.validator.addMethod("hiragana", function (value, element) {
            return this.optional(element) || /^([ぁ-んー\s]+)$/.test(value);
        });

        $('form input').keypress(function (e) {
            if (e.which == 13) {
                if ($form.validate().form()) {
                    $form.submit(); //form validation success, call ajax form submit
                }
                return false;
            }
        });
    }

    return {
        //main function to initiate the module
        init: function () {
            handleForm();
        }
    };
}();

jQuery(document).ready(function () {
    FormValidation.init();
});