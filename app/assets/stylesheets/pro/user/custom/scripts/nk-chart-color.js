/* チャートの脳活配色 */

/**
 * 16進値をrgbaに変換
 * @param {string} #で始まる16進数のカラー文字列
 * @param {number} 透明度
 * @return {number} CSSのrgba文字列
 */
function toRgba(hexColor, opacity) {
    return 'rgba(' +
        parseInt(hexColor.substring(1, 3), 16) + "," +
        parseInt(hexColor.substring(3, 5), 16) + "," +
        parseInt(hexColor.substring(5, 7), 16) + "," +
        opacity + ")";
    }
    
var bgOpacity = 0.25;

/* WCAG 2.0 Level AAA */
var nkBlueAAA = '#377BAB';
var nkGreenAAA = '#007845';
var nkRedAAA = '#B72B28';
var nkPurpleAAA = '#874DA1';
var nkOrangeAAA = '#C85208';
var nkCyanAAA = '#4A7070';
var nkPinkAAA = '#B74F61';
var nkGreyAAA = '#676C6B';
var nkBgBlueAAA = toRgba(nkBlueAAA, bgOpacity);
var nkBgGreenAAA = toRgba(nkGreenAAA, bgOpacity);
var nkBgRedAAA = toRgba(nkRedAAA, bgOpacity);
var nkBgPurpleAAA = toRgba(nkPurpleAAA, bgOpacity);
var nkBgOrangeAAA = toRgba(nkOrangeAAA, bgOpacity);
var nkBgCyanAAA = toRgba(nkCyanAAA, bgOpacity);
var nkBgPinkAAA = toRgba(nkPinkAAA, bgOpacity);
var nkBgGreyAAA = toRgba(nkGreyAAA, bgOpacity);

/* WCAG 2.0 Level AA */
var nkBlueAA = '#3399CC';
var nkGreenAA = '#29905E';
var nkRedAA = '#E43E50';
var nkPurpleAA = '#996699';
var nkOrangeAA = '#ED6D00';
var nkCyanAA = '#669999';
var nkPinkAA = '#E35394';
var nkGreyAA = '#838383';
var nkBgBlueAA = toRgba(nkBlueAA, bgOpacity);
var nkBgGreenAA = toRgba(nkGreenAA, bgOpacity);
var nkBgRedAA = toRgba(nkRedAA, bgOpacity);
var nkBgPurpleAA = toRgba(nkPurpleAA, bgOpacity);
var nkBgOrangeAA = toRgba(nkOrangeAA, bgOpacity);
var nkBgCyanAA = toRgba(nkCyanAA, bgOpacity);
var nkBgPinkAA = toRgba(nkPinkAA, bgOpacity);
var nkBgGreyAA = toRgba(nkGreyAA, bgOpacity);
