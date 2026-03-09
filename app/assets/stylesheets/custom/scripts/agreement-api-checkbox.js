 (function ($) {
     'use strict';
     $('input[type=checkbox]').on('change', function (e) {
         var fullChecked = ($(this).closest('.md-checkbox-list').find('input:checked').length == 1);
         $('.submit-agree').prop('disabled', !fullChecked);
         return false;
     });
 }).apply(this, [jQuery]);