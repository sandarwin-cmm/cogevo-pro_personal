var UIGeneral = function () {

    var handlePulsate = function () {
        if (!jQuery().pulsate) {
            return;
        }

        if (App.isIE8() == true) {
            return; // pulsate plugin does not support IE8 and below
        }

        if (jQuery().pulsate) {
            jQuery('#pulsate-danger-high').pulsate({
                color: "#E43E50",
                reach: 30,
                repeat: 3,
                speed: 600,
                glow: true
            });
            jQuery('#pulsate-danger-mid').pulsate({
                color: "#ED6D00",
                reach: 30,
                repeat: 3,
                speed: 600,
                glow: true
            });
            jQuery('#pulsate-danger-low').pulsate({
                color: "#F6Bf00",
                reach: 30,
                repeat: 3,
                speed: 600,
                glow: true
            });


            // jQuery('#pulsate-once').click(function () {
            //     $('#pulsate-once-target').pulsate({
            //         color: "#399bc3",
            //         repeat: false
            //     });
            // });

            // jQuery('#pulsate-crazy').click(function () {
            //     $('#pulsate-crazy-target').pulsate({
            //         color: "#fdbe41",
            //         reach: 50,
            //         repeat: 10,
            //         speed: 100,
            //         glow: true
            //     });
            // });
        }
    }

    return {
        //main function to initiate the module
        init: function () {
            handlePulsate();
        }
    };

}();

jQuery(document).ready(function () {
    UIGeneral.init();
});