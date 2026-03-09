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
                cardnumber: {
                    required: true,
                    //creditcard: true,
                    rangelength: [14, 16],
                    number: true,
                },
                securitycode: {
                    required: true,
                    rangelength: [3, 4],
                    number: true,
                },
                expiremonth: {
                    required: true,
                },
                expireyear: {
                    required: true,
                },
            },

            messages: {
                cardnumber:{
                    rangelength: "14桁から16桁の数字で入力してください。"
                },
                refferalcode:{
                    refcode: "ハイフンを含めた19桁のコードを入力してください。"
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