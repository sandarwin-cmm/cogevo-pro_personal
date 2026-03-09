 (function ($) {

     'use strict';

     /**
      * タグを除去
      * @param {string} タスクのタイトル
      */
     function removeTag(title) {
         return title.replace(/<("[^"]*"|'[^']*'|[^'">])*>/g, '');
     }

     /**
      * タスクのタイトルを更新
      * @param {string} タスクのタイトル
      */
     function UpdateTaskTitle(title) {
         var planeTitle = removeTag(title);
         $('#task-title').html(planeTitle);
         $('#task-stats').html('統計: ' + planeTitle);
     }
     /**
      * タスクのスクリーンショットを更新
      * MEMO: indexは見当識が0、さめがめが11であることが前提。
      * @param {number} タスクのインデックス
      */
     function updateTaskScreenShot(index) {
         $('#screen-shot').attr('src', '../assets/custom/img/task/' + (index + 1) + '.png');
     }
     /**
      * タスクの背景色を更新
      * MEMO: indexは見当識が0、さめがめが11であることが前提。
      * @param {number} タスクのインデックス
      */
     function updateTaskBackground(index) {
         var bgClass = 'panel-heading bold nk-bg ';
         if (index == 0) {
             bgClass += 'blue-aa'
         } else if (index >= 1 && index <= 3) {
             bgClass += 'green-aa'
         } else if (index >= 4 && index <= 6) {
             bgClass += 'red-aa'
         } else if (index >= 7 && index <= 9) {
             bgClass += 'grey-aa'
         } else {
             bgClass += 'purple-aa'
         }
         $('#task-title').removeClass();
         $('#task-title').addClass(bgClass);

         // 記録画面のみ
         $('#task-stats').removeClass();
         $('#task-stats').addClass(bgClass);
     }

     // for PC
     // タスクボタンがクリックされたら関連するタスクの表示情報を更新
     $('.btn-task:not(:disabled)').on('click', function (eo) {
         var $source = $(eo.currentTarget);
         var title = $source.children('div').html() + '【' + $source.closest('div .row').children('.task-category').html().trim() + '】';
         UpdateTaskTitle(title);
         $('.btn-task').each(function (index, element) {
             var $target = $(element);
             if ($source.is($target)) {
                 updateTaskScreenShot(index);
                 updateTaskBackground(index);
             } else {
                 $target.attr('aria-pressed', false);
                 $target.removeClass('active');
             }
         });
     });

     // for Mobile
     // タスク選択が変更されたら関連するタスクの表示情報を更新
     $('#task_list:not(:disabled)').change(function (eo) {
         var $source = $(eo.currentTarget);
         var title = $source.children(':selected').text();
         UpdateTaskTitle(title);
         var index = parseInt($source.children(':selected').val());
         updateTaskScreenShot(index);
         updateTaskBackground(index);
     });

 }).apply(this, [jQuery]);