var couponValidation = function () {

    var handleCoupon = function () {

        var $form = $('form');
        var $error = $('.alert-danger', $form);

        $form.validate({
            errorElement: 'span', //default input error message container
            errorClass: 'help-block', // default input error message class
            focusInvalid: false, // do not focus the last invalid input
            rules: {
                coupon: {
                    required: true,
                    minlength: 6,
                    validCodeFormat: true,
                },
            },

            messages: {
                coupon: {
                    validCodeFormat: "英数字とハイフンだけで入力してください。"
                },
            },

            // display error alert on form submit
            invalidHandler: function (event, validator) {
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
                //form.submit(); // form validation success, call ajax form submit
                $error.hide();

                // 疑似認証処理
                if ($('#coupon').val() == "TBC-COGEVO-2021") {
                    window.location.href = 'coupon-confirm.html';
                } else {
                    $error.children('span').html('この共通コードは無効です。');
                    $error.slideDown('fast');
                    App.scrollTo($error, -200);
                }

            }
        });

        // 共通コード用
        $.validator.addMethod("validCodeFormat", function (value, element) {
            return this.optional(element) || /[\w\-]{6,}$/.test(value);
        });
    }

    return {
        //main function to initiate the module
        init: function () {
            handleCoupon();
        }
    };
}();

jQuery(document).ready(function () {
    couponValidation.init();
});