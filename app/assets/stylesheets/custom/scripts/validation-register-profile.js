var validation = function () {

    var handle = function () {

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
                    required: true,
                    hiragana: true,
                },
                password: {
                    required: true,
                    pwcheck: true,
                    rangelength: [8, 16],
                },
                password2: {
                    equalTo: "#form_control_password"
                },
                zip: {
                    required: true,
                    rangelength: [7, 7],
                    number: true,
                },
                pref: {
                    required: true,
                },
                addr: {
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
                questionnaire: {
                    required: true,
                },
                questionnairedesc: {
                    required: true,
                },
            },

            messages: {
                zip:{
                    rangelength: "7桁の数字で入力してください。"
                },
                furigana:{
                    hiragana: "全角ひらがなで入力してください。"
                },
                password: {
                    pwcheck: "半角英小文字または大文字・数字をそれぞれ1文字含めてください。"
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
                form.submit(); // form validation success, call ajax form submit
                $success.hide();
                $error.hide();
            }
        });

        $.validator.addMethod("pwcheck", function (value) {
            return /^(?=.*?[a-zA-Z])(?=.*?\d)[!-~]*$/.test(value);   
        });

        $.validator.addMethod("hiragana", function (value, element) {
            return this.optional(element) || /^([ぁ-んー\s]+)$/.test(value);
        });

        // MEMO: アンケートの選択肢によっては追加情報を入力してもらう。hiddenフィールドはバリデーションから除外されるらしい。
        $('#form_control_questionnaire').change(function () {
            var val = $(this).val();
            if (val >= 15 && val <= 17) {
                $('#enquete-desc').slideDown('fast');
            } else {
                $('#enquete-desc').slideUp('fast');
            }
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