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
                password: {
                    required: true,
                    pwcheck: true,
                    rangelength: [8, 16],
                },
                passwordConfirm: {
                    equalTo: "#form_control_password"
                },
            },

            messages: {
                password: {
                    pwcheck: "半角英小文字・大文字・数字をそれぞれ1文字含めてください。"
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
            return /^(?=.*?[a-z])(?=.*?[A-Z])(?=.*?\d)[a-zA-Z\d]*$/.test(value);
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