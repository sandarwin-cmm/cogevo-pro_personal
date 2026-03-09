//初期処理
function initTask(){
	/*
	parseURLParams();
	result_afterScreenFit();
	func_afterScreenFit = result_afterScreenFit;
	if(getTaskInfoObjectFromSesionStorage() && getSessionKey() == urlParams.key){
		//既にタスク情報があり現セッションキーと同じ
		tskrst_drawTaskResultScreen();
		sendAllTaskFinishOnLastTask(drawTaskResultScreen2);
	}else{
		alert(T_GBTT("_RES_ERR_RELOAD", null, taskInfoObj.playLang));
		abortAllTask("error");
	}
	*/
}

// 2025/03/19 modified by curations - start
// 結果画面からブラウザの「戻る」ボタンを押した際に現在の画面の状態を維持する
$(function(){
	window.onunload = function () { null };
	setTimeout(window.history.forward(), 0);
});

function preventBack() { window.history.forward(); }
// 2025/03/19 modified by curations - end

//画面フィット後
function result_afterScreenFit(){
	$("#h1_resulttitle").css("transform", "scale(" + screenSizeInfo.ratio + "," + screenSizeInfo.ratio + ")");
	$("#p_resultdateinfo").css("transform", "scale(" + screenSizeInfo.ratio + "," + screenSizeInfo.ratio + ")");
	$(".result_h1case").css("height", 50 * screenSizeInfo.ratio + "px");
	$("#p_resultdateinfo").css("top", 20 * screenSizeInfo.ratio + "px");
}


//カレントタスクの情報をHTML上に描画する
function tskrst_drawTaskResultScreen(){
	$(".nk_allcase").remove();
	console.log(taskInfoObj.resultType);

	let allcase = $('<div class="nk_allcase" id="div_resultallcase">');
	let contentcase = $('<div class="nk_contentcase" />');
	if(taskInfoObj.resultType == "tri" || taskInfoObj.resultType.indexOf("tribt") >= 0){
		//TRI版結果画面
		contentcase.addClass("restype_tri");
		let divscorecase = $('<div class="div_resultscorescase flexcase flexcase_justify" />');
		let scoreandindex = $('<div class="div_resultscores" />');
		scoreandindex.append($('<h2 class="trans-tgt" data-transkey="_HTML_RES_SCIDX"></h2>'));
		scoreandindex.append($('<p id="txt_result_score" class="txt_bold"></p>'));
		scoreandindex.append($('<p id="txt_result_index" class="txt_bold"></p>'));
		divscorecase.append(scoreandindex);
		let startimgcase = $('<div class="div_resultscores" />');
		startimgcase.append($('<h2 class="trans-tgt" data-transkey="_HTML_RES_AWARD"></h2>'));
		startimgcase.append($('<img id="img_resultstars" src="" />'));
		divscorecase.append(startimgcase);
		let divmessagecase = $('<div class="div_resultscorescase flexcase flexcase_justify" style="margin-top: 20px;" />');
		divmessagecase.append($('<div id="div_resulttime" class="txt_bold" />'));
		divmessagecase.append($('<div id="div_resultmessagetext" />'));
		contentcase.append(divscorecase);
		contentcase.append(divmessagecase);
		if(taskInfoObj.resultType.indexOf("tribt") >= 0){
			let divbuttoncase = $('<div class="div_resultscorescase flexcase flexcase_center" style="margin-top: 20px;" />');
			if(taskInfoObj.resultType == "tribtauto") divbuttoncase.append($('<a id="a_resultbt_retry" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_RES_RETRY" />'));
			divbuttoncase.append($('<a id="a_resultbt_next" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_RES_NEXT" />'));
			contentcase.append(divbuttoncase);
		}
	// 2025/10/03 modified by curations - start
	// 結果表示しない結果画面
	}else if(taskInfoObj.resultType == "noresult"){
		//結果表示しない結果画面
		contentcase.append('<div class="div_resultscorescase flexcase flexcase_center" id="div_resultscorecase_times" style="margin-top: 100px;" />');
		contentcase.find("#div_resultscorecase_times").append('<div id="div_resultmessagetext" style="padding: 50px;" />');	// 2025/12/22 modified by curations - 表示用の余白を調整
		contentcase.append('<div class="div_resultscorescase flexcase flexcase_center" style="margin-top: 20px;" id="div_resultscorecase_buttons" />');
		contentcase.find("#div_resultscorecase_buttons").append($('<a id="a_resultbt_retry" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_RES_RETRY" />'));
		contentcase.find("#div_resultscorecase_buttons").append($('<a id="a_resultbt_next" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_RES_NEXT" />'));
	// 2025/10/03 modified by curations - end
	}else{
		//デフォルト（通常版）結果画面
		contentcase.append($('<div class="div_resultscorescase flexcase flexcase_justify" id="div_resultscorecase_scores" />'));
		contentcase.find("#div_resultscorecase_scores").append($('<div class="div_resultscores"><h2 class="trans-tgt" data-transkey="_HTML_RES_SCIDX" />' + 
			'<p id="txt_result_score" class="txt_bold" /><p id="txt_result_index" class="txt_bold" /></div>'));
		contentcase.find("#div_resultscorecase_scores").append($('<div class="div_resultscores"><h2 class="trans-tgt" data-transkey="_HTML_RES_AWARD" />' +
			'<img id="img_resultstars" src="" /></div>'));
		contentcase.append('<div class="div_resultscorescase flexcase flexcase_justify" id="div_resultscorecase_times" style="margin-top: 20px;" />');
		contentcase.find("#div_resultscorecase_times").append('<div class="div_timeandpastcase"><div id="div_resulttime" class="txt_bold" />' +
			'<div id="div_resultoldkyu" class="txt_bold"><span class="title trans-tgt" data-transkey="_HTML_RES_AVE" /><br><img id="img_resultstars_recent" src="" /></div></div>');
		contentcase.find("#div_resultscorecase_times").append('<div id="div_resultmessagetext" />');
		contentcase.append('<div class="div_resultscorescase flexcase flexcase_center" style="margin-top: 20px;" id="div_resultscorecase_buttons" />');
		contentcase.find("#div_resultscorecase_buttons").append($('<a id="a_resultbt_retry" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_RES_RETRY" />'));
		contentcase.find("#div_resultscorecase_buttons").append($('<a id="a_resultbt_next" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_RES_NEXT" />'));
	}
	allcase.append(contentcase);
	allcase.append($('<div class="result_h1case"><h1 id="h1_resulttitle" class="txt_bold" /><p id="p_resultdateinfo" /></div>'));
	$("body").append(allcase);
	$("#a_resultbt_retry").hide();
	fitToScreenHeight();
	result_afterScreenFit();

	com_setDummyTouchstartForCases($("#div_resultallcase"));	//ダブルタップズーム防止

	var currentResult = getCurrentTaskResult();
	var today = new Date();

	if(taskInfoObj.resultType == "tri" || taskInfoObj.resultType.indexOf("tribt") >= 0){
		//TRI版の時（過去成績比較無し）はメッセージを上書き
		currentResMessage = tskrst_getTriResultMessageText(currentResult[0], currentResult[1]);
	}

	if(taskInfoObj.resultType == "noresult"){
		// 2025/10/14 modified by curations - start
		// 言語により表示する
		// $("#div_resultmessagetext").html("おつかれさまでした<br>「次へ」ボタンを押して進みましょう");
		// 2025/12/22 modified by curations - start
		// おつかれさまでした文言を削除する
		if (taskInfoObj.playLang === 'en') {
			$("#div_resultmessagetext").html("Click the 'Next' button to proceed.");
		} else {
			$("#div_resultmessagetext").html("「次へ」ボタンを押して進みましょう");
		}
		// 2025/12/22 modified by curations - end
		// 2025/10/14 modified by curations - end
	} else {
		$("#h1_resulttitle").text(T_GBTT("_W_RECORD", null, taskInfoObj.playLang) + " : " + getTaskNameFromCodeWithLang(taskInfoObj.tname, taskInfoObj.tenname, taskInfoObj.playLang)); // 2024/04/22 modified by curations - 機能の項目が三つに変更されました
		$("#p_resultdateinfo").text(today.getFullYear() + "/" + zeroPadding(today.getMonth() + 1, 2) + "/" + zeroPadding(today.getDate(), 2) + " " + zeroPadding(today.getHours(), 2) + ":" + zeroPadding(today.getMinutes(), 2));
		$("#img_resultstars").prop("src", "../common_img/" + taskInfoObj.playLang + "/resstar" + getKyuNo(currentResult[1]) + ".png");
		$("#h1_tasktitle").text(taskInfoObj.tname); // 2024/04/22 modified by curations - タスク名をDBから取得
		$("#txt_result_score").text(currentResult[0]);
		$("#txt_result_index").html("（<span>" + T_GBTT("_W_INDEX", null, taskInfoObj.playLang) + "</span> : " + currentResult[1].toFixed(1) + "）");
		$("#div_resulttime").html("<span class='title'>" + T_GBTT("_RES_TIME", null, taskInfoObj.playLang) + "</span><br>" + (currentResult[2] / 1000.0).toFixed(1) + "<span class='tm'>" + T_GBTT("_W_SECOND", null, taskInfoObj.playLang) + "</span>");
		$("#img_resultstars_recent").prop("src", "../common_img/" + taskInfoObj.playLang + "/resstar" + getKyuNo(getCurrentTaskRecentIndex()) + ".png");
		$("#div_resultmessagetext").html(currentResMessage);

		var tmpsndlist = new Array();
		tmpsndlist.push("taskresult_" + (Math.floor(Math.random() * 4) + 1));
		tmpsndlist.push("taskresult_" + (getKyuNo(currentResult[1]) + 5));
		tmpsndlist.push("taskresult_" + (getKyuNo(currentResult[1]) * 2 + 11 + Math.floor(Math.random() * 2)));
		snd_initNAList();
		snd_addSoundInfoToNAList(tmpsndlist[0], 2000);
		snd_addSoundInfoToNAList(tmpsndlist[1], 600);
		snd_addSoundInfoToNAList(tmpsndlist[2], 500);
		snd_preLoadSounds(taskInfoObj.soundDir, tmpsndlist, tskrst_afterLoadNASound);
	}
	
	//saveResultMessage(getCurrentTaskCode(), currentResMessage);
	trans_translateWithClass(taskInfoObj.playLang);
	drawTaskResultScreen2();
}


//NAファイル読み込み後再生
function tskrst_afterLoadNASound(){
	snd_preLoadSounds("../common_se", ["bgm02"], tskrst_afterLoadNASound2);
}


//BGMファイル読み込み後再生
function tskrst_afterLoadNASound2(){
	snd_startBGM("bgm02");
	snd_startNA();
}


//ボタン等の設定
function drawTaskResultScreen2(){
	//if(tskopn_checkUserOS() == "Android"){
		//Androidだけhtml開く段階で画面押しっぱだと反応しない対策
	//	$("#a_resultbt_allabort").prop("href", "javascript:tskrst_onBtAbortClicked()");
	//	$("#a_resultbt_next").prop("href", "javascript:tskrst_onNextButtonClicked()");
	//}else{
		com_addMouseUpHandler($("#a_resultbt_allabort"), tskrst_onBtAbortClicked);
		com_addMouseUpHandler($("#a_resultbt_next"), tskrst_onNextButtonClicked);
	//}
	
	if(getIsSingleTask()){
		$("#a_resultbt_retry").show();
		//if(tskopn_checkUserOS() == "Android"){
			//Androidだけhtml開く段階で画面押しっぱだと反応しない対策
		//	$("#a_resultbt_retry").prop("href", "javascript:tskrst_onRetryButtonClicked()");
		//}else{
			com_addMouseUpHandler($("#a_resultbt_retry"), tskrst_onRetryButtonClicked);
		//}
	}
}


//次へボタンがクリックされる
function tskrst_onNextButtonClicked(ev){
	if(ev){
		ev.preventDefault();
		ev.stopPropagation();
	}
	snd_stopNA();
	tskrst_removeNextButtonEvents();
	goNextTaskFromResult();
}


//リトライボタンがクリックされる
function tskrst_onRetryButtonClicked(ev){
	if(ev){
		ev.preventDefault();
		ev.stopPropagation();
	}
	snd_stopNA();
	tskrst_removeNextButtonEvents();
	retrySameTask();
}


//中断ボタンがクリックされる
function tskrst_onBtAbortClicked(ev){
	if(ev){
		ev.preventDefault();
		ev.stopPropagation();
	}
	snd_stopNA();
	tskrst_removeNextButtonEvents();
	abortAllTask("abort");
}


//次へ系ボタンイベントを削除
function tskrst_removeNextButtonEvents(){
	com_removeMouseUpHandler($("#a_resultbt_allabort"), tskrst_onBtAbortClicked);
	com_removeMouseUpHandler($("#a_resultbt_next"), tskrst_onNextButtonClicked);
	com_removeMouseUpHandler($("#a_resultbt_retry"), tskrst_onRetryButtonClicked);
}



//TRI版メッセージテキスト（過去比較無し）を返す
function tskrst_getTriResultMessageText(sc, idx){
	var ret = "";
	var kyu = getKyuNo(idx) + 1;
	var tmpmessage;
	var keikouFlg = "";
	
	//成績による褒め
	if(kyu == 1){
		//5級
		tmpmessage = new Array(	T_GBTT("_RES_PRAISE10", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE11", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE12", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE13", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE14", null, taskInfoObj.playLang));
		keikouFlg += "0";
	}else if(kyu == 2){
		//4級
		tmpmessage = new Array(	T_GBTT("_RES_PRAISE20", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE21", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE22", null, taskInfoObj.playLang));
		keikouFlg += "0";
	}else if(kyu == 3){
		//3級
		tmpmessage = new Array(	T_GBTT("_RES_PRAISE30", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE31", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE32", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE33", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE34", null, taskInfoObj.playLang));
		keikouFlg += "1";
	}else if(kyu == 4){
		//2級
		tmpmessage = new Array(	T_GBTT("_RES_PRAISE40", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE41", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE42", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE43", null, taskInfoObj.playLang));
		keikouFlg += "1";
	}else if(kyu == 5){
		//1級
		tmpmessage = new Array(	T_GBTT("_RES_PRAISE50", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE51", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE52", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE53", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE54", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE55", null, taskInfoObj.playLang));
		keikouFlg += "1";
	}else if(kyu == 6){
		//特級
		tmpmessage = new Array(	T_GBTT("_RES_PRAISE60", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE61", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE62", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE63", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE64", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE65", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE66", null, taskInfoObj.playLang),
								T_GBTT("_RES_PRAISE67", null, taskInfoObj.playLang));
		keikouFlg += "1";
	}
	
	ret = tmpmessage[Math.floor(Math.random() * tmpmessage.length)];
	return(ret);
}


