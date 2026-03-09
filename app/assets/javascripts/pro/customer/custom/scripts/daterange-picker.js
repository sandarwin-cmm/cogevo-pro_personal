 var dateTimePickers = function () {

     var handleDatePickers = function () {

         if (jQuery().datepicker) {
             $('.date-picker').datepicker({
                 rtl: App.isRTL(),
                 orientation: "left",
                 autoclose: true,
                 language: 'ja',
                 showButtonPanel: true,
                 gotoCurrent: true,
             });
             //$('body').removeClass("modal-open"); // fix bug when inline picker is used in modal
         }

         // 初期値設定
         var now = new moment();
         $('#to').datepicker('setDate', now.format('YYYY-MM-DD'));
         $('#from').datepicker('setDate', now.subtract(1, 'months').format('YYYY-MM-DD'));

         /* Workaround to restrict daterange past date select: http://stackoverflow.com/questions/11933173/how-to-restrict-the-selectable-date-ranges-in-bootstrap-datepicker */

         // Workaround to fix datepicker position on window scroll
         $(document).scroll(function () {
             $('#modalChangeRange .date-picker').datepicker('place'); //#modal is the id of the modal
         });
     }

     return {
         //main function to initiate the module
         init: function () {
             handleDatePickers();
         }
     };

 }();

 jQuery(document).ready(function () {
     dateTimePickers.init();
 });