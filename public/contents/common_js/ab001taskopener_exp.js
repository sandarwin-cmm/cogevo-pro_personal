var windowResizeTimer;		//ウインドウリサイズ時のチェック



//画面フィット後
function taskopen_afterScreenFit(){
	$("#h1_tasktitle").css("transform", "scale(" + screenSizeInfo.ratio + "," + screenSizeInfo.ratio + ")");
	$(".taskopen_h1case").css("height", 180 * screenSizeInfo.ratio + "px");
	$("#h1_tasktitle").css("width", "1024px");
}


//初期処理・情報獲得後用コールバック
function tskopn_initPage(ev){
	if(taskInfoObj && getCurrentTaskCode() != ""){
		//$(".nk_allcase").hide();
		let allcase = $('<div class="nk_allcase" id="div_allcase_taskopener" />');
		let contentcase = $('<div class="nk_contentcase" />');
		contentcase.append($("<a href='javascript:onBtAbortClicked(null);' >リンク</a>"));
		contentcase.append($('<a id="a_bt_taskstart" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_COM_START"></a>'));
		//contentcase.append($('<img id="img_taskthumbnail" src="" />'));
		//contentcase.append($('<div id="div_taskdescription" class="textselect_enabled"></div>'));
		//contentcase.append($('<a id="a_bt_taskstart" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_COM_START"></a>'));
		//contentcase.append($('<a id="a_bt_allabort" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_COM_ABORT"></a>'));
		//contentcase.append($('<a id="a_bt_moredescription" class="txt_bold actionbutton trans-tgt" data-transkey="_HTML_OP_DETAIL"></a>'));
		//let ttlcase = $('<div class="taskopen_h1case flexcase flexcase_center" />');
		//ttlcase.append($('<h1 id="h1_tasktitle"></h1>'));
		allcase.append(contentcase);
		//allcase.append(ttlcase);
		$("body").append(allcase);
		fitToScreenHeight();
		//taskopen_afterScreenFit();

		//com_setDummyTouchstartForCases($("#div_allcase_taskopener"));	//ダブルタップズーム防止

		//drawTaskOpenScreen();
		//displayTaskVersion();					//バージョン番号の表示
		
		snd_preLoadSounds(taskInfoObj.soundDir, ["starttask_1", "starttask_2", "starttask_3"], tskopn_iniPage_taskNALoad);
		trans_translateWithClass(taskInfoObj.playLang);

		if(tskopn_checkUserOS() == "iOS"){
			//iOSでは一枚かませる
			let openerscreen = $("<div class='div_taskopenerforios' id='div_taskopenerforios' />");
			openerscreen.append($("<img src='../common_img/" + taskInfoObj.playLang + "/tap_before_task.png' />"));
			openerscreen.hide();
			$("#div_allcase_taskopener").append(openerscreen);
		}
	}else{
		alert("予期せぬエラーが発生しました。\nメニュー画面に戻ります。");
		abortAllTask("error");
	}
}


//タスク別のNA読み込み
function tskopn_iniPage_taskNALoad(){
	snd_preLoadSounds("./na_" + taskInfoObj.playLang, [getCurrentTaskCode() + "_1", getCurrentTaskCode() + "_2"], tskopn_initPage_afterNALoaded);
}


//初期処理・NA読み込み後 SE読み込み
function tskopn_initPage_afterNALoaded(){
	snd_preLoadSounds("../common_se", ["pgop01","se_poka"], tskopn_initPage_afterNALoaded2);
}


//初期処理・NA読み込み後コールバック
function tskopn_initPage_afterNALoaded2(){
	if(tskopn_checkUserOS() == "iOS"){
		$("#div_taskopenerforios").fadeIn(200);
		com_addMouseDownHandler($("#div_taskopenerforios"), tskopn_removeTaskOpenScreenForIOS);
	}else{
		snd_initNAList();
		snd_addSoundInfoToNAList("pgop01"					,	0);
		snd_addSoundInfoToNAList(getCurrentTaskCode() + "_1",	0);
		snd_addSoundInfoToNAList(getCurrentTaskCode() + "_2",	2000);
		snd_addSoundInfoToNAList("starttask_1",					3000);
		snd_addSoundInfoToNAList("starttask_3",					1000);
		snd_addSoundInfoToNAList("starttask_2",					3000);
		snd_startNA();
	}
	com_addMouseDownHandler($("#a_bt_allabort"), onBtAbortClicked);
	//com_addMouseDownHandler($("#a_bt_taskstart"), tskopn_startTaskContent);
	$("#a_bt_taskstart").prop("href", "javascript:tskopn_startTaskContent()");
	com_addMouseDownHandler($("#a_bt_moredescription"), onBtDescriptionClicked);
}


//タスク前のiOS用画面消去
function tskopn_removeTaskOpenScreenForIOS(){
	com_removeMouseDownHandler($("#div_taskopenerforios"), tskopn_removeTaskOpenScreenForIOS);
	$("#div_taskopenerforios").remove();
	snd_initNAList();
	snd_addSoundInfoToNAList("pgop01"					,	100);
	snd_addSoundInfoToNAList(getCurrentTaskCode() + "_1",	0);
	snd_addSoundInfoToNAList(getCurrentTaskCode() + "_2",	2000);
	snd_addSoundInfoToNAList("starttask_1",					3000);
	snd_addSoundInfoToNAList("starttask_3",					1000);
	snd_addSoundInfoToNAList("starttask_2",					3000);
	snd_startNA();
}


//説明画面を閉じた後のNA
function tskopn_startNAAfterDescription(){
	snd_initNAList();
	snd_addSoundInfoToNAList("starttask_1",					3000);
	snd_addSoundInfoToNAList("starttask_3",					1000);
	snd_startNA();
}


//タスク本体スタート
function tskopn_startTaskContent(ev){
	snd_playSE("se_poka");
	ev.preventDefault();
	ev.stopPropagation();
	snd_stopNA();
	com_removeMouseDownHandler($("#a_bt_allabort"), onBtAbortClicked);
	com_removeMouseDownHandler($("#a_bt_taskstart"), tskopn_startTaskContent);
	com_removeMouseDownHandler($("#a_bt_moredescription"), onBtDescriptionClicked);
	$("#div_allcase_taskopener").remove();

	$(".nk_allcase").fadeIn(100);
	tskcom_taskInitStep1();
}


//カレントタスクの情報をHTML上に描画する
function drawTaskOpenScreen(){
	$("#h1_tasktitle").text(packageInfo.title[taskInfoObj.playLang]);
	$("#div_taskdescription").html(packageInfo.description[taskInfoObj.playLang]);
	$("#img_taskthumbnail").prop("src", "../common_img/" + taskInfoObj.playLang + "/" + getCurrentTaskCode() + ".png");
}


//中断ボタンがクリックされる
function onBtAbortClicked(ev){
	//ev.preventDefault();
	//ev.stopPropagation();
	snd_stopNA();
	abortAllTask("abort");
}


//説明ボタン
function onBtDescriptionClicked(ev){
	ev.preventDefault();
	ev.stopPropagation();
	incrementInstructionCounter();
	
	snd_stopNA();
	tskdsk_initDescription();
}



//ウインドウリサイズ系	//////////////////////////////////////////////////////////////////////

function onWindowResize(){
	if(!windowResizeTimer){
		windowResizeTimer = setTimeout(onWindowResize_after, 250);
	}
}

function onWindowResize_after(){
	clearTimeout(windowResizeTimer);
	windowResizeTimer = null;
	fitToScreenHeight();
}



//その他			//////////////////////////////////////////////////////////////////////

//OSの判定
function tskopn_checkUserOS(){
	var ua = window.navigator.userAgent.toLowerCase();
	if(ua.indexOf("windows nt") !== -1) {
		return("Windows");
	}else if(ua.indexOf("android") !== -1) {
		return("Android");
	}else if(ua.indexOf("iphone") !== -1 || ua.indexOf("ipad") !== -1) {
		return("iOS");
	}else if(ua.indexOf("mac os x") !== -1 && 'ontouchstart' in window) {
		return("iOS");
	}else if(ua.indexOf("mac os x") !== -1) {
		return("MacOS");
	}else{
		return("other");
	}
}


