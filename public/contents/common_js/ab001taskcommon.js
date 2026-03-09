var canvas;
var stage;
var oneTaskStartTime;		//1タスク総時間測定用の開始時間
var stageStartTime;			//時間得点算出用のステージ開始時間
var taskAllScore;			//現タスクの現在の得点
var g_StageCircle;			//ステージ前待ちGraphics
var s_StageCircle;			//ステージ前待ちShape
var stageCircleInfo;		//ステージ前待ち関連情報
var nk_mcResult;			//結果表示MC
var resultCallbackFunc;		//結果表示後のコールバック
var btPassCallbackFunc;		//パスボタンのコールバック
var btAbortCallbackFunc;	//中断ボタンのコールバック

var mcResultY = 384;					//結果表示のy座標
var waitingCircleColor = "#0099ff";		//開始待ち円弧の色
var waitingCircleRadius = 250;			//開始待ち円弧の半径
var waitingCircleThick = 24;			//開始待ち円弧の太さ
var waitingCircleInterval;				//開始待ち円弧アニメ時にいっしょに呼び出すfunction

var tempStageTimes;			//ステージ平均時間計算用Array
var log_stageStartTime;		//ログ用ステージ開始時間

var windowResizeTimer;		//ウインドウリサイズ時のチェック
var taskVersionNumberText;	//タスクのバージョンテキスト
var nk_miniparts;

var taskcommonVersionNumberText = "c5";	//TaskCommonスクリプトのバージョンテキスト	★★★★★★★★★★★★	//c5 = 2024/05/29



//全タスク共通初期処理
$(function(){
	$(".nk_allcase").hide();
	fitToScreenHeight();
	$(window).resize(onWindowResize);

	//開始前の不用意なタッチ操作防止用カバー
	let thestyle = "position:fixed; top:0; left:0; width:100%; height:100%; background-color:rgba(0,0,0,0.05); z-index:10000; "
	thestyle += "pointer-events:auto; touch-action:none;";
	$("body").append($("<div id='div_coverwaitstarting' style='" + thestyle + "'></div>"));
	$("#div_coverwaitstarting").on("touchstart", com_preventTouchForCases);
	$("#div_coverwaitstarting").on("touchend", com_preventTouchForCases);
	$("#div_coverwaitstarting").on("mousedown", com_preventTouchForCases);
	$("#div_coverwaitstarting").on("mouseup", com_preventTouchForCases);
	
	if(typeof AdobeAn != "undefined"){
		var comp=AdobeAn.getComposition("88ACD6F9C2BE3F4E815349221146DA72");
		nk_miniparts=comp.getLibrary();
	}

	global_loadPackageJson();
	parseURLParams();
	getTaskInfoFirst(function(){
		tskopn_initPage();
		$("#div_coverwaitstarting").remove();
	});
});

function tskcom_taskInitStep1(){
	if(taskInfoObj){
		trans_translateWithClass(taskInfoObj.playLang);
		if(!global_checkSessionTaskStarted()){
			global_saveSessionTaskStart();	//開始をプロット
			oneTaskStartTime = (new Date()).getTime();
			taskAllScore = 0;
			if(typeof createjs !== "undefined"){
				canvas = document.getElementById("mycanvas");
				stage = new createjs.Stage(canvas);
				if(createjs.Touch.isSupported() == true) createjs.Touch.enable(stage);		//タッチデバイスへのタッチイベントへの対応
			}
		
			currentStageAve = 0;
			currentStageCount = 0;
			currentGoodCount = 0;
			currentBadCount = 0;
			currentPassCount = 0;
			currentRetryCount = 0;
			currentBackCount = 0;
			currentAddition = new Array();
			tempStageTimes = new Array();

			nlog_initNLogData();
			
			
			initTask();		//タスクの初期化　initTask()は各タスクで用意
			$("#a_bt_abort").click(onAbortButtonClicked);
			$("#a_bt_pass").click(onPassButtonClicked);
			$('body').on('contextmenu',function(e){
				return false;
			});
		}else{
			//プレイ中リロード
			alert(T_GBTT("_COM_ERR_RELOAD", null, taskInfoObj.playLang));
			abortAllTask("error");
		}
	}else{
		//タスク情報オブジェクトが無い
		alert(T_GBTT("_COM_ERR_NOINFO", null, taskInfoObj.playLang));
		abortAllTask("error");
	}
};


//バージョン番号の表示（global.js . taskcommon . 各タスク　の3セクション
function displayTaskVersion(){
	$("#div_allcase_taskopener").append($("<p id='p_taskversion'>v: " + globalVersionNumberText + " " + taskcommonVersionNumberText + " " + packageInfo.version + "</p>"));
}



//タスク終了 →　成績確定　→　送信	（タスクごとに異なるログ用の要素を配列で） フラッシュライトとカード記憶では独自にステージ時間を計ってrealStageTimeに指定
function finishOneTask(addition, realStageTime){
	currentTaskTime = (new Date()).getTime() - oneTaskStartTime;
	taskInfoObj.resultTime = currentTaskTime;
	culcTaskIndex();
	
	if(tempStageTimes.length > 0){
		//ステージ時間の記録があれば、平均値を出す
		var i;
		for(i=0; i<tempStageTimes.length; i++){
			currentStageAve += tempStageTimes[i];
		}
		currentStageAve /= tempStageTimes.length;
	}
	if(realStageTime){
		sendTaskResult(realStageTime);
	}else{
		sendTaskResult(tempStageTimes);
	}
}


//【RowLog】ステージ時間計測の開始
function log_startTimeCount(){
	log_stageStartTime = (new Date()).getTime();
}

//【RowLog】ステージ終了時に呼ぶ　→　時間と正誤を記録（時間得点計算系だろうが何だろうが呼ぶ　＆　log_startTimeCount()をステージ前に呼んでおくのは必須
function log_finishOneStage(res){
	let stagetime = (new Date()).getTime() - log_stageStartTime;
	tempStageTimes.push(stagetime);
	if(currentNLogData.stagedata && currentNLogData.stagedata.length > 0){
		currentNLogData.stagedata[currentNLogData.stagedata.length - 1].stagetime = (stagetime / 1000.0).toFixed(2);	//N log ステージ時間 
	}
	currentStageCount++;
	if(res){
		currentGoodCount++;
	}else{
		currentBadCount++;
	}
}

//【RowLog】やり直しボタンの回数インクリメント
function log_addRetryButtonCount(){
	currentRetryCount++;
}

//【RowLog】ひとつ戻るボタンの回数インクリメント
function log_addBackButtonCount(){
	currentBackCount++;
}

//パスボタンの回数インクリメント
function log_addPassButtonCount(){
	currentPassCount++;
}

//【RowLog】付加情報を追加
function log_pushAdditionalInfo(val){
	currentAddition.push(val);
}


//【N log】新ログ タスク追加情報部分の初期化（タスク開始時（各タスクからではなくtaskcommon.jsで呼ぶ
function nlog_initNLogData(){
	currentNLogData = new Object();
	currentNLogData.stagedata = new Array();
}

//【N log】ステージ毎のデータ枠を作成（ステージ開始時（各タスクで呼ぶ
function nlog_makeStageDataObj(){
	currentNLogData.stagedata.push(new Object());
}

//【N log】ステージごとのデータにデータ追加
function nlog_addValueToStageData(k, val){
	if(currentNLogData.stagedata.length > 0){
		currentNLogData.stagedata[currentNLogData.stagedata.length - 1][k] = val;
	}
}




//パスボタンEnabled切り替え
function changePassButtonEnable(val){
	if(val){
		if($("#a_bt_pass").hasClass("disabledbutton")) $("#a_bt_pass").removeClass("disabledbutton");
	}else{
		if(!$("#a_bt_pass").hasClass("disabledbutton")) $("#a_bt_pass").addClass("disabledbutton");
	}
}

//パスボタン
function onPassButtonClicked(ev){
	if(!$("#a_bt_pass").hasClass("disabledbutton")){
		if(btPassCallbackFunc){
			log_addPassButtonCount();
			btPassCallbackFunc();
		}
	}
}


//タスク中断ボタンEnabled切り替え
function changeAbortButtonEnable(val){
	if(val){
		if($("#a_bt_abort").hasClass("disabledbutton")) $("#a_bt_abort").removeClass("disabledbutton");
	}else{
		if(!$("#a_bt_abort").hasClass("disabledbutton")) $("#a_bt_abort").addClass("disabledbutton");
	}
}

//タスク中断ボタン
function onAbortButtonClicked(ev){
	if(!$("#a_bt_abort").hasClass("disabledbutton")){
		if(btAbortCallbackFunc) btAbortCallbackFunc();
		abortAllTask("abort");
	}
}



//タスクパーツ系	//////////////////////////////////////////////////////////////////////

//ステージ待ち円弧表示
function startWaitingCircle(time, func){
	g_StageCircle = new createjs.Graphics();
	s_StageCircle = new createjs.Shape(g_StageCircle);
	s_StageCircle.x = parseFloat($("#mycanvas").prop("width")) / 2;
	s_StageCircle.y = 384;
	s_StageCircle.rotation = -90;
	stage.addChild(s_StageCircle);
	stageCircleInfo = new Object();
	stageCircleInfo.waitTime = time;
	stageCircleInfo.startTime = (new Date()).getTime();
	stageCircleInfo.intervalID = setInterval(waitingCircleStep, 33);
	stageCircleInfo.callBackFunc = func;
	stageCircleInfo.finishFlg = false;
}
function waitingCircleStep(){
	if(stageCircleInfo.finishFlg){
		clearInterval(stageCircleInfo.intervalID);
		if(stageCircleInfo.callBackFunc) stageCircleInfo.callBackFunc();
	}else{
		g_StageCircle.clear();
		g_StageCircle.setStrokeStyle(waitingCircleThick);
		g_StageCircle.beginStroke("rgba(0,0,0,0.15)");
		g_StageCircle.arc(0, 0, waitingCircleRadius, 0, Math.PI * 2);
		g_StageCircle.setStrokeStyle(waitingCircleThick);
		g_StageCircle.beginStroke(waitingCircleColor);
		var per = ((new Date()).getTime() - stageCircleInfo.startTime) / stageCircleInfo.waitTime;
		if(per >= 1) per = 1;
		g_StageCircle.arc(0, 0, waitingCircleRadius, 0, Math.PI * 2 * per);
		stage.update();
		if(per >= 1){
			stageCircleInfo.finishFlg = true;
		}
	}
	if(waitingCircleInterval) waitingCircleInterval();
}

//ステージ待ち円弧削除
function clearWaitingCircle(){
	if(stageCircleInfo){
		clearInterval(stageCircleInfo.intervalID);
		stageCircleInfo = null;
	}
	if(g_StageCircle){
		g_StageCircle.clear();
		g_StageCircle = null;
	}
	if(s_StageCircle){
		stage.removeChild(s_StageCircle);
		s_StageCircle = null;
	}
	stage.update();
}

//結果の表示
function comeTaskResult(res, func){
	switch(res){
		case "good":		nk_mcResult = new nk_miniparts.nk_res_good(); break;
		case "goodlong":	nk_mcResult = new nk_miniparts.nk_res_good_long(); break;
		case "bad":			nk_mcResult = new nk_miniparts.nk_res_bad(); break;
		case "badlong":		nk_mcResult = new nk_miniparts.nk_res_bad_long(); break;
		case "badretry":	nk_mcResult = new nk_miniparts.nk_res_bad_long_retry(); break;
		case "finish":		nk_mcResult = new nk_miniparts.nk_res_finish(); break;
	}
	console.log(res);
	resultCallbackFunc = func;
	nk_mcResult.x = parseFloat($("#mycanvas").prop("width")) / 2;
	nk_mcResult.y = mcResultY;
	stage.addChild(nk_mcResult);
	createjs.Ticker.setFPS(24);
	createjs.Ticker.addEventListener("tick", comeTaskResult_step);
}
function comeTaskResult_step(ev){
	if(nk_mcResult.currentFrame >= nk_mcResult.totalFrames - 1){
		nk_mcResult.stop();
		stage.removeChild(nk_mcResult);
		createjs.Ticker.removeEventListener("tick", comeTaskResult_step);
		stage.update();
		if(resultCallbackFunc) resultCallbackFunc();
		resultCallbackFunc = null;
	}else{
		//if(nk_mcResult.currentFrame <= 1 && nk_mcResult.mc_zannen){
		if(nk_mcResult.mc_zannen){
			var langoffset = 0;
			if(taskInfoObj.playLang && taskInfoObj.playLang == "en") langoffset = 1;
			nk_mcResult.mc_zannen.gotoAndStop(0 + langoffset);
			nk_mcResult.mc_zannen.stop();
		}
		stage.update();
	}
}



//タスク得点計算系	//////////////////////////////////////////////////////////////////////

//1問の時間計測開始
function startTimeCount(){
	stageStartTime = (new Date()).getTime();
}



//時間得点計算　（正解得点と時間ボーナスを計算してAllScoreに加算　時間だけ返す
function addScoreAndTimeScore(sc, maxtime, maxscore){
	var ret = (new Date()).getTime() - stageStartTime;
	if(stageStartTime && stageStartTime > 0){
		var tmpscore = Math.floor(1.0 * (maxtime - ret) / maxtime * maxscore);
		if(tmpscore < 0) tmpscore = 0;
		taskAllScore += tmpscore + sc;
		stageStartTime = null;
		console.log("Score: " + sc + " + timesc:" + tmpscore + " → (allScore:" + taskAllScore + ")");
	}else{
		console.log("【警告】計測時間が初期化されていません。適切なタイミングでstartTimeCount()をコールしてください");
	}
	return(ret);
}



//タスクの指数を計算して成績確定　→　タスク情報オブジェクトに保存　（※※finishOneTaskから呼ばれる
function culcTaskIndex(){
	currentTaskIndex = 0.0;
	currentTaskScore = taskAllScore;
	
	//指数→　(10 × ( 点数 - 平均点) ÷ 標準偏差 + 50) × 2　　←通常の偏差値50センターを倍にして100センターに
	if(currentTaskScore){
		currentTaskIndex = (10.0 * (currentTaskScore - getCurrentTaskStdScore()) / getCurrentTaskStdDiv() + 50.0) * 2.0;
		if(currentTaskIndex < 0) currentTaskIndex = 0;
	}
	taskInfoObj.resultScore = currentTaskScore;
	taskInfoObj.resultIndex = currentTaskIndex;

	//メッセージもここで生成
	currentResMessage = global_getResultMessageText(
		currentTaskScore, 
		currentTaskIndex, 
		// 2024/04/22 modified by curations - start
		// タスク名をdbから取得するため、当コードは廃止
		taskInfoObj.tname,
		// getTaskNameFromCode(getCurrentTaskCode()), 
		// 2024/04/22 modified by curations - start
		getUserName(), 
		getCurrentTaskRecentIndex(), 
		getCurrentTaskHighScore()
	);
	
	console.log("Score:" + currentTaskScore + " / Index:" + currentTaskIndex.toFixed(2) + " / Msg:" + currentResMessage);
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




//タッチイベント系	//////////////////////////////////////////////////////////////////////

//タッチイベントを判定して、mousedown処理をつける（イベントがダブらないように（targetはjQueryオブジェクト
function com_addMouseDownHandler(target, func){
	if('ontouchstart' in window){
		target.on("touchstart", func);
	}else{
		target.on("mousedown", func);
	}
}
//それを外す
function com_removeMouseDownHandler(target, func){
	if('ontouchstart' in window){
		target.off("touchstart", func);
	}else{
		target.off("mousedown", func);
	}
}

//タッチイベントを判定して、mouseup処理をつける（イベントがダブらないように（targetはjQueryオブジェクト
function com_addMouseUpHandler(target, func){
	if('ontouchstart' in window){
		target.on("touchend", func);
	}else{
		target.on("mouseup", func);
	}
}
//それを外す
function com_removeMouseUpHandler(target, func){
	if('ontouchstart' in window){
		target.off("touchend", func);
	}else{
		target.off("mouseup", func);
	}
}


//拡大してしまうボタン系ケースにtouchStartイベントを設定する
function com_setDummyTouchstartForCases(tgt){
	//Windowsの場合は無視 ChromeOSの場合も無視
	if(window.navigator.userAgent.toLowerCase().indexOf("windows") < 0 && 
		window.navigator.userAgent.indexOf("CrOS") < 0 &&
		window.navigator.userAgent.indexOf("Android") < 0){
		tgt.on("touchstart", com_preventTouchForCases);
	}
}

//ボタンケース等へのタッチイベントをpreventする
function com_preventTouchForCases(ev){
	ev.preventDefault();
	ev.stopPropagation();
}



//タスクユーティリティ	//////////////////////////////////////////////////////////////////////

function changeCursorToPointer(){
	document.body.style.cursor = "pointer";
}

function changeCursorToDefault(){
	document.body.style.cursor = "";
}


//ファイルプリロード	//////////////////////////////////////////////////////////////////////

var com_preloadFilesCallbackFunc;

//ファイルロード
function com_preloadFiles(folder, files, func){
	var i;
	var manifest = new Array();
	com_preloadFilesCallbackFunc = func;
	com_preLoader = new createjs.LoadQueue(false);
	com_preLoader.addEventListener("complete", com_preloadFiles_complete);
	com_preLoader.addEventListener("error", com_preloadFiles_error);
	com_preLoader.addEventListener("fileerror", com_preloadFiles_error);
	for(i=0; i<files.length; i++){
		manifest.push({id:files[i], src: folder + "/" + files[i]});
	}
	com_preLoader.loadManifest(manifest);
}
function com_preloadFiles_complete(){
	com_preLoader.removeEventListener("complete", com_preloadFiles_complete);
	com_preLoader = null;
	if(com_preloadFilesCallbackFunc){
		var tmpfunc = com_preloadFilesCallbackFunc;
		com_preloadFilesCallbackFunc = null;
		tmpfunc();
	}
}
function com_preloadFiles_error(ev){
	console.log(ev);
}




