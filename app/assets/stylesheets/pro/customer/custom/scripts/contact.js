var redirectToMailer = function () {

    function converter(M) {
        var str = "",
            str_as = "";
        for (var i = 0; i < M.length; i++) {
            str_as = M.charCodeAt(i);
            str += String.fromCharCode(str_as + 1);
        }
        return str;
    }

    function mailTo(title) {
        eval(String.fromCharCode(108, 111, 99, 97, 116, 105, 111, 110, 46, 104, 114, 101, 102, 32,
                61, 32, 39, 109, 97, 105, 108, 116, 111, 58) +
            converter(String.fromCharCode(114, 116, 111, 111, 110, 113, 115, 63, 115, 97, 98, 51, 48, 47, 45, 98, 110, 108,
                62, 114, 116, 97, 105, 100, 98, 115, 60)) +
            title + "'");
    }

    mailTo("CogEvo Pro お問い合わせ");
}