        (function ($) {

            'use strict';

            /*
            Form validation
            */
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
                    },
                    reason: {
                        required: true,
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

                    $error.hide();

                    // 検証をパスしたら手動でポップアップ表示
                    $.magnificPopup.open({
                        items: {
                            src: '#modalWithdrawal'
                        },
                        type: 'inline',
                        fixedContentPos: false,
                        fixedBgPos: true,

                        overflowY: 'auto',

                        closeBtnInside: true,
                        preloader: false,

                        midClick: true,
                        removalDelay: 200,
                        mainClass: 'my-mfp-zoom-in',
                        modal: true
                    });
                }
            });

            /*
            Modal Dismiss
            */
            $(document).on('click', '.modal-dismiss', function (e) {
                e.preventDefault();
                $.magnificPopup.close();
            });

            /*
            Modal Confirm
            */
            $(document).on('click', '.modal-confirm-submit', function (e) {
                e.preventDefault();
                $.magnificPopup.close();

                $success.slideDown('fast');
                $error.hide();

                var btnId = $('.form-actions>:submit').attr('id');
                $success.children('span').html(toAlertMessage('fa-check', '解約手続きが完了しました。ご利用誠にありがとうございました。'));
                App.scrollTo($success, -200);
            });

        }).apply(this, [jQuery]);