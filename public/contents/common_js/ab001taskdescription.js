var tskdsk_pageIndex;
var tskdsk_naList;
var tskdsk_currentSoundList;


//初期処理
function tskdsk_initDescription(){
	tskdsk_pageIndex = 0;
	// 2024/04/22 modified by curations - start
	// DBからのnarration取得
	tskdsk_naList = taskInfoObj.narration;
	// tskdsk_naList = tskdsk_getAllNAList(getCurrentTaskCode());
	// 2024/04/22 modified by curations - end

	$("#div_allcase_taskopener").hide();
	let allcase = $('<div class="nk_allcase desc_background" id="dev_desc_background" />');
	let contentcase = $('<div class="nk_contentcase" />');
	contentcase.append($('<a id="a_desc_bt_prev" class="actionbutton txt_bold buttonshadow trans-tgt" data-transkey="_HTML_DESC_BACK"></a>'));
	contentcase.append($('<a id="a_desc_bt_next" class="actionbutton txt_bold buttonshadow trans-tgt" data-transkey="_HTML_DESC_NEXT"></a>'));
	contentcase.append($('<p id="p_descguide_tonext" class="p_description_guide trans-tgt" data-transkey="_HTML_DESC_CONTINUE"></p>'));
	contentcase.append($('<p id="p_descguide_toclose" class="p_description_guide trans-tgt" data-transkey="_HTML_DESC_PRESSCLOSE"></p>'));
	contentcase.append($('<img id="img_descriptionimage" src="" />'));
	contentcase.append($('<a id="a_desc_bt_closedescription" class="actionbutton txt_bold buttonshadow trans-tgt" data-transkey="_HTML_DESC_CLOSE"></a>'));
	allcase.append(contentcase);
	$("body").append(allcase);
	trans_translateWithClass(taskInfoObj.playLang);
	fitToScreenHeight();
	
	if(tskopn_checkUserOS() == "Android"){
		//Androidだけhtml開く段階で画面押しっぱだと反応しない対策
		$("#a_desc_bt_closedescription").prop("href", "javascript:closeTaskDescription()");
		$("#a_desc_bt_next").prop("href", "javascript:tskdsk_goNextPage()");
		$("#a_desc_bt_prev").prop("href", "javascript:tskdsk_goPrevPage()");
	}else{
		//com_addMouseDownHandler($("#a_desc_bt_closedescription"), closeTaskDescription);
		$("#a_desc_bt_closedescription").on("click", closeTaskDescription);
		com_addMouseDownHandler($("#a_desc_bt_next"), tskdsk_goNextPage);
		com_addMouseDownHandler($("#a_desc_bt_prev"), tskdsk_goPrevPage);
	}

	tskdsk_startOnePage()
}



//ページ開始
function tskdsk_startOnePage(){
	$("#p_descguide_tonext").hide();
	$("#img_descriptionimage").prop("src", "../common_img/" + taskInfoObj.playLang + "/desc_" + getCurrentTaskCode() + (tskdsk_pageIndex + 1) + ".png");
	if(tskdsk_pageIndex > 0){
		$("#a_desc_bt_prev").show();
	}else{
		$("#a_desc_bt_prev").hide();
	}
	if(tskdsk_pageIndex < tskdsk_naList.length - 1){
		$("#a_desc_bt_next").show();
	}else{
		$("#a_desc_bt_next").hide();
	}
	
	var i;
	tskdsk_currentSoundList = new Array();
	for(i=0; i<tskdsk_naList[tskdsk_pageIndex].length; i++){
		tskdsk_currentSoundList.push(getCurrentTaskCode() + "_" + tskdsk_naList[tskdsk_pageIndex][i]);
	}
	snd_preLoadSounds("./na_" + taskInfoObj.playLang, tskdsk_currentSoundList, tskdsk_startOnePage_loadCommonNA);
}
function tskdsk_startOnePage_loadCommonNA(){
	if(tskdsk_pageIndex < tskdsk_naList.length - 1){
		tskdsk_currentSoundList.push("description_1");
	}else if(tskdsk_pageIndex == tskdsk_naList.length - 1){
		tskdsk_currentSoundList.push("description_2");
	}
	snd_preLoadSounds(taskInfoObj.soundDir, [tskdsk_currentSoundList[tskdsk_currentSoundList.length - 1]], tskdsk_startOnePage_soundStart);
}
function tskdsk_startOnePage_soundStart(){
	var i;
	snd_initNAList();
	for(i=0; i<tskdsk_currentSoundList.length; i++){
		if(i < tskdsk_currentSoundList.length - 1){
			snd_addSoundInfoToNAList(tskdsk_currentSoundList[i], 1000);
		}else{
			snd_addSoundInfoToNAList(tskdsk_currentSoundList[i], 2000);
		}
	}
	snd_startNA(null, tskdsk_checkFinishOneNA);
}


//ナレーション1個終了
function tskdsk_checkFinishOneNA(sndidx){
	if(tskdsk_pageIndex < tskdsk_naList.length - 1 && sndidx == tskdsk_naList[tskdsk_pageIndex].length - 1){
		$("#p_descguide_tonext").fadeIn("fast");
	}
}


//次のページ
function tskdsk_goNextPage(ev){
	if(ev){
		ev.preventDefault();
		ev.stopPropagation();
	}
	snd_stopNA();
	tskdsk_pageIndex++;
	tskdsk_startOnePage();
}


//前のページ
function tskdsk_goPrevPage(ev){
	if(ev){
		ev.preventDefault();
		ev.stopPropagation();
	}
	snd_stopNA();
	tskdsk_pageIndex--;
	tskdsk_startOnePage();
}



//閉じる
function closeTaskDescription(ev){
	if(ev){
		ev.preventDefault();
		ev.stopPropagation();
	}
	snd_stopNA();
	com_removeMouseDownHandler($("#a_desc_bt_closedescription"), closeTaskDescription);
	com_removeMouseDownHandler($("#a_desc_bt_next"), tskdsk_goNextPage);
	com_removeMouseDownHandler($("#a_desc_bt_prev"), tskdsk_goPrevPage);
	$("#dev_desc_background").remove();

	$("#div_allcase_taskopener").fadeIn(100);
	tskopn_startNAAfterDescription();
}



//タスク・ページごとのナレーション番号リストを返す
function tskdsk_getAllNAList(tcode){
	var ret;
	switch(tcode){
		case "kentoshiki": ret = [[3,4,5,6,7,8,9]]; break;
		case "trail": ret = [[3,4,5],[6,7,8,9]]; break;
		case "twins": ret = [[3,4,5,6],[7,8,9,10]]; break;
		case "watch": ret = [[3,4,5],[6,7]]; break;
		case "lights": ret = [[3,4],[5,6]]; break;
		case "card2": ret = [[3,4],[5,6,7,8]]; break;
		case "story": ret = [[3,4,5],[6,7,8]]; break;
		case "route": ret = [[3,5],[4,6,7,8]]; break;
		case "step": ret = [[3,4],[5,6,7,8]]; break;
		case "numstep": ret = [[3,4,5],[6,7,8,9]]; break;
		case "justfit": ret = [[3,4,5,6,7]]; break;
		case "samegame": ret = [[3,4],[5,6,7,8]]; break;
		case "honey": ret = [[3,4],[5,6],[7,8,9]]; break;
		case "fruit": ret = [[4,5,6,7,8,9]]; break;
		case "listenpic": ret = [[3,4,5,6]]; break;
		case "color": ret = [[3,4],[5,6],[7,8,9],[10,11,12]]; break;
		case "whereami": ret = [[3,4,5,6],[7,8,9,10]]; break;
	}
	return(ret);
}

