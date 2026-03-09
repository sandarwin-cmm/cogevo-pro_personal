var TableDatatablesManaged = function () {

    var initTable = function () {

        var $table = $('#datatable-user');

        // begin first table
        var table = $table.dataTable({

            // Internationalisation. For more info refer to http://datatables.net/manual/i18n
            "language": {
                "aria": {
                    "sortAscending": ": activate to sort column ascending",
                    "sortDescending": ": activate to sort column descending"
                },
                "emptyTable": "データがありません。",
                "info": "_START_ ～ _END_ を表示 (全 _TOTAL_ 件中)",
                "infoEmpty": "キーワードにマッチするユーザーはいません。",
                "infoFiltered": "(フィルター済み 1 件 全 _MAX_ 件)",
                "lengthMenu": "表示件数 _MENU_",
                "search": "絞り込み",
                "zeroRecords": "マッチするレコードが見つかりませんでした",
                "paginate": {
                    "previous": "Prev",
                    "next": "Next",
                    "last": "Last",
                    "first": "First"
                }
            },

            // Or you can use remote translation file
            //"language": {
            //   url: '//cdn.datatables.net/plug-ins/3cfcc339e89/i18n/Portuguese.json'
            //},

            // Uncomment below line("dom" parameter) to fix the dropdown overflow issue in the datatable cells. The default datatable layout
            // setup uses scrollable div(table-scrollable) with overflow:auto to enable vertical scroll(see: assets/global/plugins/datatables/plugins/bootstrap/dataTables.bootstrap.js). 
            // So when dropdowns used the scrollable div should be removed. 
            //"dom": "<'row'<'col-md-6 col-sm-12'l><'col-md-6 col-sm-12'f>r>t<'row'<'col-md-5 col-sm-12'i><'col-md-7 col-sm-12'p>>",

            "stateSave": true, // save datatable state(pagination, sort, etc) in cookie.

            // "bAutoWidth": true,
            // "aoColumns": [
            //     { sWidth: 'auto' },
            //     { sWidth: 'auto' },
            //     { sWidth: 'auto' } ],

            "lengthMenu": [
                [10, 25, 50, 100],
                [10, 25, 50, 100] // change per page values here
            ],
            // set the initial value
            "pageLength": 10,

            "pagingType": "bootstrap_full_number",
            "columnDefs": [{
                    'orderable': true,
                    "searchable": true,
                    'targets': [1, 2, 3, 4, 5]
                },
                // {
                //     "className": "dt-body-right",
                //     'targets': [1, 2]
                // },
                {
                    'orderable': false,
                    "searchable": false,
                    'targets': [0, 6],
                },
            ],
            "order": [
                [1, "desc"]
            ] // set first column as a default sort by asc
        });

        $table.find('.group-checkable').change(function () {
            var set = jQuery(this).attr("data-set");
            var checked = jQuery(this).is(":checked");
            jQuery(set).each(function () {
                if (checked) {
                    $(this).prop("checked", true);
                    $(this).parents('tr').addClass("active");
                } else {
                    $(this).prop("checked", false);
                    $(this).parents('tr').removeClass("active");
                }
            });
        });

        $table.on('change', 'tbody tr .checkboxes', function () {
            $(this).parents('tr').toggleClass("active");
        });

        // グループフィルターを絞り込みの左に配置
        $('.dataTables_filter').after($('.table-actions-wrapper'));
    }

    return {

        //main function to initiate the module
        init: function () {
            if (!jQuery().dataTable) {
                return;
            }
            initTable();
        }
    };

}();

if (App.isAngularJsApp() === false) {
    jQuery(document).ready(function () {
        TableDatatablesManaged.init();
    });
}