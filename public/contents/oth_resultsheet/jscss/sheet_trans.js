

$(function(){
	
});



//クラス「trans-tgt」のHTMLを翻訳して全て表示
function trans_translateWithClass(lang){
	all = $(".trans-tgt");
	for(let i=0; i<all.length; i++){
		if($(all[i]).data("transkey")){
			if($(all[i]).data("transreplace")){
				$(all[i]).html(trans_getBasicTransTxt($(all[i]).data("transkey"), $(all[i]).data("transreplace"), lang));
			}else{
				$(all[i]).html(trans_getBasicTransTxt($(all[i]).data("transkey"), null, lang));
			}
		}
	}
}


//クラス「trans-tgt-sheet」のHTMLを翻訳して全て表示
function trans_translateWithClassOnSheet(){
	all = $(".trans-tgt-sheet");
	for(let i=0; i<all.length; i++){
		var templang = $(all[i]).closest(".langcase").data("lang");
		if($(all[i]).data("transkey")){
			if($(all[i]).data("transreplace")){
				$(all[i]).html(trans_getBasicTransTxt($(all[i]).data("transkey"), $(all[i]).data("transreplace"), templang));
			}else{
				$(all[i]).html(trans_getBasicTransTxt($(all[i]).data("transkey"), null, templang));
			}
		}
	}
}


//タスクコードから翻訳タスク名を返す
function trans_getTaskNameWithCode(code, lang){
	return(T_GBTT("_TSK_" + code.toUpperCase(), null, lang));
}



//キーを渡して翻訳語を返す
function T_GBTT(key, rep, lang){
	return(trans_getBasicTransTxt(key, rep, lang));
}
function trans_getBasicTransTxt(key, rep, lang){
	let ret = "????";
	if(tlansrationData[key] && tlansrationData[key][lang] && tlansrationData[key][lang].length){
		ret = tlansrationData[key][lang];
		if(rep !== undefined && rep !== null){
			ret = ret.replace(/\#/g, rep);
		}
		ret = ret.replace(/\\n/g, "\n");
	}
	return(ret);
}



var tlansrationData = {
	"_SHEET_HISRECORD":{"ja":"# さんの記録","en":"#'s records"},
	"_SHEET_RECDATE":{"ja":"記録日時","en":"Time of the record"},
	"_SHEET_YOURTREND":{"ja":"現在の傾向","en":"Your trend"},
	"_SHEET_SCALE":{"ja":"拡大⇔縮小","en":"Scaling"},
	"_SHEET_PRINT":{"ja":"印刷","en":"Print"},
	"_SHEET_CLOSE":{"ja":"閉じる","en":"Close"},
	"_SHEET_ORIENTATION":{"ja":"見当識","en":"Orientation"},
	"_SHEET_ATTENTION":{"ja":"注意力","en":"Attention"},
	"_SHEET_MEMORY":{"ja":"記憶力","en":"Memory"},
	"_SHEET_PLAN":{"ja":"計画力","en":"Planning"},
	"_SHEET_SPACE":{"ja":"空間認識力","en":"Spatial awareness"},
	"_SHEET_BALANCE":{"ja":"認知機能バランス","en":"Cognitive function balance"},
	"_SHEET_NAME":{"ja":"お名前","en":"Name"},
	"_SHEET_TYPE":{"ja":"タイプ","en":"Type"},
	"_SHEET_PRTTIME":{"ja":"印刷日時","en":"Print time"},
	"_SHEET_CURRENT":{"ja":"今回","en":"This session"},
	"_SHEET_TREND":{"ja":"現在","en":"Trend"},
	"_SHEET_INDEX":{"ja":"指数","en":"Index"},
	"_SHEET_SCORE":{"ja":"得点","en":"Score"},
	"_SHEET_TIME":{"ja":"時間","en":"Time"},
	"_TSK_KENTOSHIKI":{"ja":"見当識","en":"Orientation"},
	"_TSK_TRAIL":{"ja":"視覚探索","en":"Trail Making"},
	"_TSK_TWINS":{"ja":"双子探し","en":"Twins"},
	"_TSK_WATCH":{"ja":"ストップウォッチ","en":"Stopwatch"},
	"_TSK_LIGHTS":{"ja":"フラッシュライト","en":"Flashing Lights"},
	"_TSK_CARD2":{"ja":"カード記憶","en":"Remember the Cards"},
	"_TSK_STORY":{"ja":"ストーリー","en":"The Story"},
	"_TSK_ROUTE":{"ja":"ルート99","en":"Route 99"},
	"_TSK_STEP":{"ja":"ステップ","en":"Footsteps"},
	"_TSK_NUMSTEP":{"ja":"ナンバーステップ","en":"Number Steps"},
	"_TSK_JUSTFIT":{"ja":"ジャストフィット","en":"Same Shape"},
	"_TSK_SAMEGAME":{"ja":"さめがめ","en":"Same Game"},
	"_TSK_COLOR":{"ja":"色あて","en":"Colors"},
	"_TSK_HONEY":{"ja":"ハニカムライト","en":"Honeycomb Lights"},
	"_TSK_FRUIT":{"ja":"フルーツあつめ","en":"Fruits Collector"},
	"_TSK_LISTENPIC":{"ja":"きき絵","en":"Listen and Touch"},
	"_SHEET_ALLEVAL":{"ja":"総合評価","en":"Overall evaluation"},
	"_SHEET_TITLE":{"ja":"CogEvo 結果シート","en":"CogEvo Printer-friendly format"},
	"_SHEET_ADDINFO":{"ja":"追加情報","en":"Additional info"}
};


