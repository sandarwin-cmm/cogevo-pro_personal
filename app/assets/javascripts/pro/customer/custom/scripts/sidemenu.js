// サイドメニューの親メニュー選択時に最初の子メニューを自動選択
$(function () {
    $('.page-sidebar-menu').find('a.nav-toggle').on('click', function (event) {
        var $target = $(this).parent().find('.nav-item .nav-link');
        window.location.href = $target.attr('href');
    });
});