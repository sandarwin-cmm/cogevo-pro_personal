(function($) {

    'use strict';

    /*
    Modal with CSS animation
    */
    $('.modal-with-zoom-anim').magnificPopup({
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

    /*
    Modal Dismiss
    */
    $(document).on('click', '.modal-dismiss', function(e) {
        e.preventDefault();
        $.magnificPopup.close();
    });

    /*
    Modal Confirm
    */

    $(document).on('click', '.modal-confirm-delete', function(e) {
        e.preventDefault();
        $.magnificPopup.close();
        alert("共通コードの認証を取り消しました。");
        $('#coupon-info').text("なし");
        $('#credit-card').slideDown('fast');
        $('#contract').slideDown('fast');
        $('#auth-message').slideUp('fast');
    });

    $(document).on('click', '.modal-confirm-register', function(e) {
        e.preventDefault();
        $.magnificPopup.close();

        // モック固有の疑似認証
        var val = $('#couponcode').val();
        if (val == '1111-1111-1111-1111') {
            $('#credit-card').slideUp('fast');
            $('#contract').slideUp('fast');
            $('#auth-message').slideDown('fast');
        } else {
            $('#credit-card').slideDown('fast');
            $('#contract').slideDown('fast');
            $('#auth-message').slideUp('fast');
        }
        $('#coupon-info').text(val);
    });

}).apply(this, [jQuery]);