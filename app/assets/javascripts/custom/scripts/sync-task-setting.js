 (function ($) {

     'use strict';

     /**
      * checkboxと対になるradioを取得。
      * MEMO: idがcheckbox1～12、radio1～12で命名されていることが前提。
      * @param {jQuery oject} 対象のcheckbox
      * @return {jQuery object} 対になるradio
      */
     function getPairRadio($checkbox) {
         var no = $checkbox.attr('id').substr('checkbox'.length);
         return $('#radio' + no);
     }
     // 選択可能タスクと対象タスクの状態を同期
     $('input[type=checkbox]').on('change', function (e) {
         if ($(this).closest('.md-checkbox-list').find('input:checked').length == 0) {
             alert('このチェックは外せません。各カテゴリーで最低一つはタスクを選択する必要があります。');
             $(this).prop('checked', !$(this).is('checked'));
         } else {
             var $pairRadio = getPairRadio($(this));
             $pairRadio.prop('disabled', !$(this).is(':checked'));
             if ($pairRadio.is(':disabled') && $pairRadio.is(':checked')) {
                 // 無効化されていない対象タスクを選択
                 // MEMO: 仕様上、必ず一つは残る
                 var selectableRadio = $pairRadio.closest('.md-radio-list').find('input[type=radio]:not(:disabled)')[0];
                 $(selectableRadio).prop('checked', true);
             }
         }
         return false;
     });
 }).apply(this, [jQuery]);