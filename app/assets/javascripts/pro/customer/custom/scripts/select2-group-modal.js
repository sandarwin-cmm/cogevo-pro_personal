var BulkOperationSelect2 = function () {

    var handleBulkOperation = function () {

        // Set the "bootstrap" theme as the default theme for all Select2
        // widgets.
        //
        // @see https://github.com/select2/select2/issues/2927
        $.fn.select2.defaults.set("theme", "bootstrap");

        /*
        グループ一括変更
        */
        $(".select-group").select2({
            allowClear: false,
            placeholder: 'グループを選択',
            width: null,
            dropdownParent: $("#modalBulkChangeGroup"),
            language: 'ja'
        });

        /*
        一括本登録に伴うグループ一括変更
        */
        $(".select-group2").select2({
            allowClear: false,
            placeholder: 'グループを選択',
            width: null,
            dropdownParent: $("#modalBulkChangeStatus"),
            language: 'ja'
        });
        $(".select-days").select2({
            allowClear: true,
            placeholder: '',
            width: null,
            language: 'ja',
            minimumResultsForSearch: Infinity
        });
        $(".select-hours").select2({
            allowClear: true,
            placeholder: '',
            width: '80px',
            language: 'ja',
            minimumResultsForSearch: Infinity
        });

        // title を無効に
        // $('.select-group').on('change', function (e) {
        //     $('.select2-selection__rendered').removeAttr('title');
        // });

        // 初回分
        // $('.select2-selection__rendered').removeAttr('title');

        $("button[data-select2-open]").click(function () {
            $("#" + $(this).data("select2-open")).select2("open");
        });

        $(":checkbox").on("click", function () {
            $(this).parent().nextAll("select").prop("disabled", !this.checked);
        });

        // copy Bootstrap validation states to Select2 dropdown
        //
        // add .has-waring, .has-error, .has-succes to the Select2 dropdown
        // (was #select2-drop in Select2 v3.x, in Select2 v4 can be selected via
        // body > .select2-container) if _any_ of the opened Select2's parents
        // has one of these forementioned classes (YUCK! ;-))
        $(".select2, .select2-multiple, .select2-allow-clear, .js-data-example-ajax").on("select2:open", function () {
            if ($(this).parents("[class*='has-']").length) {
                var classNames = $(this).parents("[class*='has-']")[0].className.split(/\s+/);

                for (var i = 0; i < classNames.length; ++i) {
                    if (classNames[i].match("has-")) {
                        $("body > .select2-container").addClass(classNames[i]);
                    }
                }
            }
        });

        $(".js-btn-set-scaling-classes").on("click", function () {
            $("#select2-multiple-input-sm, #select2-single-input-sm").next(".select2-container--bootstrap").addClass("input-sm");
            $("#select2-multiple-input-lg, #select2-single-input-lg").next(".select2-container--bootstrap").addClass("input-lg");
            $(this).removeClass("btn-primary btn-outline").prop("disabled", true);
        });
    }

    return {
        //main function to initiate the module
        init: function () {
            handleBulkOperation();
        }
    };

}();

if (App.isAngularJsApp() === false) {
    jQuery(document).ready(function () {
        BulkOperationSelect2.init();
    });
}