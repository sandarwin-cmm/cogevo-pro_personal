var apiURL = "/task-main"; // 2024/04/22 modified by curations - タスクのルート
var taskInfoSessionStorageItem = "nk_taskInfoObj";
var defaultErrorPath = "../index.html";
var urlParams;
var taskInfoObj;
var packageInfo;		//cogevo_package.jsonの内容
var tempCllBack;
var currentTaskScore;	//直前のタスク結果：得点
var currentTaskIndex;	//直前のタスク結果：指数
var currentTaskTime;	//直前のタスク結果：プレイ時間
var currentStageAve;	//直前のタスク結果：ステージ平均時間
var currentStageCount;	//直前のタスク結果：ステージ数
var currentGoodCount;	//直前のタスク結果：正解数
var currentBadCount;	//直前のタスク結果：誤答数
var currentPassCount;	//直前のタスク結果：パス回数
var currentRetryCount;	//直前のタスク結果：やり直し数
var currentBackCount;	//直前のタスク結果：ひとつ戻る数
var currentAddition;	//直前のタスク結果：付加情報
var currentAddition2;	//直前のタスク結果：付加情報第2世代
var currentResMessage;	//直前のタスク結果：メッセージ
var currentNLogData;	//N用追加ログオブジェクト

var taskResultSendRetryCnt = 0;		//結果送信のリトライ数カウント
var timerBeforeMoveToResult;

var contentCaseRatio;	//コンテンツの拡縮比率
var screenSizeInfo;		//画面サイズ情報の保持（w, h, ratio, mode:landscale/portrait

var globalVersionNumberText = "g3";		//global.jsのバージョン番号テキスト	★★★★★★★★★★★★	//g3:2024/02/21 g1:2023/11/17



$(function(){
	//window.console = {};
	//window.console.log = function(i){return;};						//disable console.log	★★★★★★★★
});


//Package Json関連	////////////////////////////////////////////////////////////////////////

//cogevo_packagejsonを読む
function global_loadPackageJson(){
	packageInfo = null;
	$.ajax({
		type:		"GET", // 2024/04/22 modified by curations - index.htmlを呼ぶ
		url:		"./cogevo_package.json",
		dataType:	"json",
		async: 		false,
		success:	global_loadPackageJson_after,
		error:		global_loadPackageJson_after
	});
}
function global_loadPackageJson_after(dt){
	console.log(dt);
	if(dt && dt.name && dt.version) packageInfo = dt;
}




//画面遷移管理		////////////////////////////////////////////////////////////////////////

//タスク終了　→　成績通知　→　結果画面へ
function sendTaskResult(stagetime){
	taskResultSendRetryCnt++;
	// 2024/04/22 modified by curations - start
	// rawlogとmessage追加のため、Object()新作成
	let resultobj = new Object();
	resultobj.rawlog = makeRawLogDataForSend(stagetime);
	// var resultobj = makeRawLogDataForSend(stagetime);
	// 2024/04/22 modified by curations - start
	resultobj.tcode = getCurrentTaskCode();
	resultobj.score = currentTaskScore;
	resultobj.index = currentTaskIndex.toFixed(2);
	resultobj.playtime = (currentTaskTime  / 1000.0).toFixed(2);
	resultobj.message = com_removeHTMLTags(currentResMessage);
	for(let k in currentNLogData){
		//タスク独自追加分を追加
		resultobj[k] = currentNLogData[k];
	}
	console.log(resultobj);
	$.ajax({
		type:		"POST",
		url:		apiURL,
		dataType:	"json",
		data: {
			"type":			"taskresult",
			"key":			encodeURIComponent(getSessionKey()),
			"tcode": 	packageInfo.tcode, // 2024/04/22 modified by curations
			"resultdata":	JSON.stringify(resultobj)
		},
		success:	taskResult_success,
		error:		taskResult_error
	});
}
//成績通知後
function taskResult_success(dat){
	if(dat){
		if(dat.result == "noerror"){
			tskrst_drawTaskResultScreen();
		}else if(dat.result == "servererror"){
			taskResult_error(null);
		}else{
			alert("エラーが発生いたしました。\nメニュー画面でもう一度操作し、タスクをやり直してください。");
			abortAllTask("error");
		}
	}
}
//通知リトライ
function taskResult_retry(e){
	sendTaskResult(null);
	console.log("Retry");
}
//成績通知後：エラー
function taskResult_error(dat){
	if(taskResultSendRetryCnt < 5){
		setTimeout(taskResult_retry, 100);
	}else{
		alert("通信エラーが発生いたしました。\nメニュー画面でもう一度操作し、タスクをやり直してください。");
		abortAllTask("error");
	}
}


//Rawデータログ部分を生成
function makeRawLogDataForSend(stagetime){
	// 2024/04/22 modified by curations - start
	// let savelogobject = new Object();
	// savelogobject.stg_avetime = (currentStageAve / 1000.0).toFixed(2);		//ステージ平均時間
	// savelogobject.stg_stgcount = currentStageCount;							//ステージ数
	// savelogobject.tsk_goodcount = currentGoodCount;							//正解数
	// savelogobject.tsk_badcount = currentBadCount;							//誤答数
	// savelogobject.tsk_passcount = currentPassCount;							//パス回数
	// savelogobject.tsk_accuracyrate = 0;										//正解率
	// if(currentStageCount) savelogobject.tsk_accuracyrate = (currentGoodCount / currentStageCount).toFixed(2);
	// savelogobject.tsk_retrycount = currentRetryCount;						//やり直しを行った数
	// savelogobject.tsk_backcount = currentBackCount;							//ひとつ戻るを行った数
	// savelogobject.tsk_instructioncount = getInstructionCounter();			//詳しい説明を読んだ回数
	// if(taskInfoObj && taskInfoObj.tryage) savelogobject.tryage = taskInfoObj.tryage;								//年齢

	// return(savelogobject);

	var nowtime = new Date();
	var nowtimetxt = nowtime.getFullYear() + "-" + zeroPadding(nowtime.getMonth() + 1, 2) + "-" + zeroPadding(nowtime.getDate(), 2) + " ";
	nowtimetxt += zeroPadding(nowtime.getHours(), 2) + ":" + zeroPadding(nowtime.getMinutes(), 2) + ":" + zeroPadding(nowtime.getSeconds(), 2);
	var savelogline = (currentStageAve / 1000.0).toFixed(2) + ",";	//8:ステージ平均時間
	savelogline += currentStageCount + ",";							//9:ステージ数
	savelogline += currentGoodCount + ",";							//10:正解数
	savelogline += currentBadCount + ",";							//11:誤答数
	savelogline += currentPassCount + ",";							//12:パス回数
	if(currentStageCount){											//13:正解率
		savelogline += (currentGoodCount / currentStageCount).toFixed(2) + ",";
	}else{
		savelogline += "0,";
	}
	savelogline += currentRetryCount + ",";						//14:やり直し数
	savelogline += currentBackCount + ",";							//15:ひとつ戻る数
	savelogline += getInstructionCounter() + ",";					//16:詳しい説明を読んだ回数
	if(taskInfoObj && taskInfoObj.tryage) savelogline += taskInfoObj.tryage + ",";								//年齢
	if(currentAddition && currentAddition.length) savelogline += currentAddition.join(",") + ",";		//付加情報
	savelogline += "ND,";											//区切り
	
	var i;
	for(i=0; i<stagetime.length; i++){
		savelogline += (stagetime[i] / 1000.0).toFixed(2) + ",";	//ステージごとの所要時間（秒
	}
	savelogline += "EOD,"											//区切り
	if(currentAddition2 && currentAddition2.length) savelogline += currentAddition2.join(",");			//付加情報 第2世代
	return(savelogline);	//rawlogとmessage追加
	// 2024/04/22 modified by curations - end
}




//結果画面から次へ進む
function goNextTaskFromResult(){
	global_goNextFromTask("gonext");
}


//タスクのリトライ
function retrySameTask(){
	// 2024/04/22 modified by curations - start
	$.ajax({
		type:		"POST",
		url:		apiURL,
		dataType:	"json",
		data: {
			"type":	"requestnewkey",
			"key":	encodeURIComponent(getSessionKey()),
			"tcode": getCurrentTaskCode()
		},
		success:	retrySameTask_after,
		error:		retrySameTask_after
	});
	// global_goNextFromTask("retrytask");
	// 2024/04/22 modified by curations - end
}

// 2024/04/22 modified by curations - start
//タスクの差し替え
function retrySameTask_after(dat){
	// taskInfoObj = null;
	removeTaskInfoOnSessionStorage();

	if(dat && dat.result == "noerror" && dat.key && dat.tcode && taskInfoObj.status == 'pro'){
		window.location.href ="/contents/task_"+dat.tcode+"/task_"+dat.tcode+".html?status=pro&key="+dat.key;
	}
	else if(dat && dat.result == "noerror" && dat.key && dat.tcode){
		window.location.href ="/contents/task_"+dat.tcode+"/task_"+dat.tcode+".html?key="+dat.key;
	}
	else{
		alert("リトライのリクエストが受け付けられませんでした。\nメニューに戻ります。");
		abortAllTask("error");
	}
}
// 2024/04/22 modified by curations - end

//セッションを中断する（Abort／Error
function abortAllTask(tp){
	// 2024/04/22 modified by curations - start
	// global_goNextFromTask(tp);
	//タスク global.js 中断変更
	$.ajax({
		type:		"POST",
		url:		apiURL,
		dataType:	"json",
		data: {
			"type":		"taskfinish",
			"key":	  encodeURIComponent(getSessionKey()),
			"tcode": 	packageInfo.tcode,
			"trigger": tp
		},
		success:	abortAllTask_after,
		error:		abortAllTask_after
	});
	// 2024/04/22 modified by curations - end
}

// 2024/04/22 modified by curations - start
//タスク情報取得後
function abortAllTask_after(dat){
	global_goAbortTask(dat.trigger);
}

//タスク global.js 中断遷移先変更
function global_goAbortTask(trigger){
	let senddata = new Object();
	senddata.trigger = trigger;
	senddata.key = encodeURIComponent(getSessionKey());
	let path = getIsSingleTask() ? taskInfoObj.status == 'pro' ? '/customer/user/task/select' : '/task/select' : taskInfoObj.errorPath;
	com_postIt(path, senddata);
}
// 2024/04/22 modified by curations - end


//共通で次の画面へ
function global_goNextFromTask(trigger){
	let senddata = new Object();
	senddata.trigger = trigger;
	senddata.key = encodeURIComponent(getSessionKey());
	if(taskInfoObj && taskInfoObj.transPath){
		com_postIt(taskInfoObj.transPath, senddata);
	}else{
		com_postIt(defaultErrorPath, senddata);
	}
}



//詳しい説明を読んだ回数をインクリメントする
function incrementInstructionCounter(){
	taskInfoObj.instructCntList++;
}


//詳しい説明を読んだ回数を得る
function getInstructionCounter(){
	return(taskInfoObj.instructCntList);
}



//タスク情報受信管理		////////////////////////////////////////////////////////////////////////

//サーバからタスク情報を取得する
function getTaskInfoFirst(cbfunc){
	if(cbfunc) tempCllBack = cbfunc;
	if(urlParams.key && packageInfo){
		$.ajax({
			type:		"POST",
			url:		apiURL,
			dataType:	"json",
			data: {
				"type":		"trytask",
				"key": 		encodeURIComponent(urlParams.key),
				"tcode": 	packageInfo.tcode
			},
			success:	taskInfo_success,
			error:		taskInfo_error
		});
	}else{
		alert("URLもしくはパッケージ情報が正しくありません。\nメニュー画面に戻ります。");
		abortAllTask("error");
	}
}
//タスク情報取得後
function taskInfo_success(dat){
	console.log(dat);
	if(dat && dat.result == "noerror"){
		taskInfoObj = new Object();
		taskInfoObj.targetKey = urlParams.key;		//セッショントークン
		taskInfoObj.tcode = dat.tcode;				//タスクコード
		taskInfoObj.task_image = dat.task_image;	//画像を取得 // 2025/07/25 modified by curations
		taskInfoObj.tscore = dat.stdscore;			//標準点
		taskInfoObj.tstddiv = dat.stddev;			//標準偏差
		taskInfoObj.urecentIdx = dat.recentindex;	//最近の指数
		taskInfoObj.uhighScore = dat.highscore;		//最高点
		taskInfoObj.uName = dat.uname;				//利用者名
		taskInfoObj.isSingle = dat.issingle;		//シングルタスク？
		taskInfoObj.resultScore = null;				//各タスクの得点
		taskInfoObj.resultIndex = null;				//各タスクの指数
		taskInfoObj.resultTime = null;				//各タスクのプレイ時間
		taskInfoObj.soundDir = "../common_na/";		//NA音声ディレクトリ名
		taskInfoObj.transPath = "../transition.php";	//N　遷移先パス	
		taskInfoObj.errorPath = "../transition.php";	//Abort・異常終了時画面 // 2024/04/22 modified by curations
		taskInfoObj.playLang = "ja";				//使用言語
		taskInfoObj.isEvent = 0;					//イベントユーザーかどうか（0:通常ユーザー　1:イベントユーザー
		taskInfoObj.instructCntList = 0;			//詳しい説明を読んだ回数
		taskInfoObj.resultType = "normal";			//結果画面のタイプ（normal:通常版　tri:TRI版　noresult：結果非表示版
		if(dat.tryage) taskInfoObj.tryage = dat.tryage;			//年齢
		// 2024/04/22 modified by curations - start
		// DBから取得
		taskInfoObj.tname = dat.tname;	//DBからja名を取得
		taskInfoObj.tenname = dat.enname;		//DBからen名を取得
		taskInfoObj.narration = dat.narration;	//DBからnarrationを取得
		taskInfoObj.status = urlParams.status;	//セッションステータス
		// 2024/04/22 modified by curations - end
		if(dat.transpath)	taskInfoObj.transPath = dat.transpath;
		if(dat.errorpath)	taskInfoObj.errorPath = dat.errorpath;	// 2024/04/22 modified by curations - Abort・異常終了時画面
		if(dat.playlang)	taskInfoObj.playLang = dat.playlang;
		if(dat.isevent)		taskInfoObj.isEvent = dat.isevent;
		if(dat.restype) 	taskInfoObj.resultType = dat.restype;

		taskInfoObj.soundDir += taskInfoObj.playLang;

		if(!global_checkSessionTaskStarted()){
			$("body").addClass("lang_" + taskInfoObj.playLang);		//body　に　lang_ja、lang_enといったクラスを付加
			if(tempCllBack){
				let tempfunc = tempCllBack;
				tempfunc();
			}
		}else{
			//プレイ中リロード
			alert(T_GBTT("_COM_ERR_RELOAD", null, taskInfoObj.playLang));
			abortAllTask("reloaded");
		}
	}else{
		taskInfo_error(null, null);
	}
	tempCllBack = null;
}
//タスク情報取得エラー
function taskInfo_error(dat, dat2){
	console.log(dat);
	alert("通信エラーが発生いたしました。\nメニュー画面でもう一度操作し、タスクをやり直してください。");
	// 2024/04/22 modified by curations - start
	// タスク側 global.js タスク展開変更対応
	// abortAllTask("error");
	// 2024/04/22 modified by curations - end
}




//セッション重複管理			////////////////////////////////////////////////////////////////////////

//セッションのタスク開始保存
function global_saveSessionTaskStart(){
	window.sessionStorage.setItem("cogevo_n_session_startedtask", getSessionKey());
}

//タスク開始済み？（開始済みならばtrue
function global_checkSessionTaskStarted(){
	let ret = false;
	if(window.sessionStorage.cogevo_n_session_startedtask){
		if(window.sessionStorage.cogevo_n_session_startedtask == getSessionKey()) ret = true;
	}
	return(ret);
}




//タスク情報オブジェクト管理		////////////////////////////////////////////////////////////////////////

//セッションキーを返す
function getSessionKey(){
	var ret = "";
	if(taskInfoObj && taskInfoObj.targetKey){
		ret = taskInfoObj.targetKey;
	}
	return(ret);
}

//カレントのタスクコードを返す
function getCurrentTaskCode(){
	var ret = "";
	if(taskInfoObj){
		ret = taskInfoObj.tcode;
	}
	return(ret);
}

//カレントのタスク標準点を返す
function getCurrentTaskStdScore(){
	var ret = -1;
	if(taskInfoObj){
		ret = taskInfoObj.tscore;
	}
	return(ret);
}

//カレントのタスク標準偏差を返す
function getCurrentTaskStdDiv(){
	var ret = -1;
	if(taskInfoObj){
		ret = taskInfoObj.tstddiv;
	}
	return(ret);
}

//カレントの「最近の指数」を返す
function getCurrentTaskRecentIndex(){
	var ret = 0;
	if(taskInfoObj){
		ret = taskInfoObj.urecentIdx;
	}
	return(ret);	
}


//カレントのハイスコアを返す
function getCurrentTaskHighScore(){
	var ret = 0;
	if(taskInfoObj){
		ret = taskInfoObj.uhighScore;
	}
	return(ret);	
}


//利用者名を返す
function getUserName(){
	var ret = "";
	if(taskInfoObj && taskInfoObj.uName){
		ret = taskInfoObj.uName;
	}
	return(ret);	
}

//カレント結果情報を配列（得点、指数、millisec）で返す
function getCurrentTaskResult(){
	var ret = new Array(0,0,0);
	if(taskInfoObj){
		ret[0] = taskInfoObj.resultScore;
		ret[1] = taskInfoObj.resultIndex;
		ret[2] = taskInfoObj.resultTime;
	}
	return(ret);
}

//シングルタスクかどうか
function getIsSingleTask(){
	return(taskInfoObj.isSingle);
}

//セッションストレージのタスク情報を削除する
function removeTaskInfoOnSessionStorage(){
	window.sessionStorage.removeItem(taskInfoSessionStorageItem);
	//console.log("removed");
}

//イベントユーザーかどうか？
function getIsEventUser(){
	var ret = false;
	if(taskInfoObj.isEvent === 1) ret = true;
	return(ret);
}



//結果メッセージ保持管理		////////////////////////////////////////////////////////////////////////

//結果メッセージオブジェクトを取り出す
function getResultMessageObj(){
	var ret;
	if(window.sessionStorage.nk_taskresultmessage){
		ret = JSON.parse(window.sessionStorage.nk_taskresultmessage);
	}else{
		ret = new Object();
	}
	return(ret);
}

//結果メッセージをセッションストレージに保存
function saveResultMessage(tcode, msg){
	var msgObj = getResultMessageObj();
	msgObj[tcode] = msg;
	window.sessionStorage.nk_taskresultmessage = JSON.stringify(msgObj);
}




//ユーティリティ			////////////////////////////////////////////////////////////////////////

var func_afterScreenFit;	//フィット後の独自処理用フック
var windowResizeTimer = 0;		//リサイズが確定するまでの確認ようタイマー

//画面サイズに合わせてフィットさせる
function fitToScreenHeight(){
	if(document.body.clientHeight < 250 && windowResizeCounter < 10){
		windowResizeCounter++;
		windowResizeTimer = setTimeout(fitToScreenHeight, 100);
	}else{
		clearTimeout(windowResizeTimer);
		windowResizeTimer = null;
		windowResizeCounter = 0;
		
		screenSizeInfo = new Object();
		window.scrollTo(0,0);
		$("body").removeClass("portrait");
		screenSizeInfo.ratio = Math.min(document.body.clientHeight / 768, document.body.clientWidth / 1024);
		screenSizeInfo.x = (document.body.clientWidth - 1024 * screenSizeInfo.ratio) / 2;
		screenSizeInfo.w = 1024 * screenSizeInfo.ratio;
		screenSizeInfo.h = 768 * screenSizeInfo.ratio;
		if(isWindowLandScape()){
			screenSizeInfo.mode = "landscape";
		}else{
			$("body").addClass("portrait");
			screenSizeInfo.mode = "portrait";
		}
		contentCaseRatio = screenSizeInfo.ratio;
		screenSizeInfo.y = 0;

		$(".nk_contentcase").css("transform-origin", "top left");
		$(".nk_contentcase").css("transform", "scale(" + screenSizeInfo.ratio + "," + screenSizeInfo.ratio + ")");
		if(isWindowLandScape()){
			$(".nk_contentcase").css("left", screenSizeInfo.x + "px");
		}else{
			$(".nk_contentcase").css("left", screenSizeInfo.y + "px");
		}
		$("body").removeClass("smaller");
		if(screenSizeInfo.ratio < 1) $("body").addClass("smaller");
		$("#a_bt_abort").css("transform", "scale(" + screenSizeInfo.ratio + "," + screenSizeInfo.ratio + ")");
		$("#a_bt_pass").css("transform", "scale(" + screenSizeInfo.ratio + "," + screenSizeInfo.ratio + ")");
		if(func_afterScreenFit){
			func_afterScreenFit();
		}
	}
}
function isWindowLandScape(){
	return(document.body.clientHeight < document.body.clientWidth);
}

//ゼロパディング
function zeroPadding(no, cnt){
	var ret = "0000000000000" + no;
	return(ret.slice(cnt * -1));
}

//配列をシャッフル
function array_shuffle(arr){
	var i;
	for(i = arr.length - 1; i > 0; i--){
		var r = Math.floor(Math.random() * (i + 1));
		var tmp = arr[i];
		arr[i] = arr[r];
		arr[r] = tmp;
	}
}

//度数から座標を返す
function getPosBy360(d){
	var rad = d / 360 * (Math.PI * 2);
	var ret = new Object();
	ret.x = Math.cos(rad);
	ret.y = Math.sin(rad);
	return(ret);
}

//2点間の距離を返す
function com_getDistance(x1, y1, x2, y2){
	return(Math.sqrt( Math.pow((x1 - x2), 2) + Math.pow((y1 - y2), 2) ));
}

//配列の値を合計する
function array_sum(arr){
	let ret = 0;
	for(let i=0; i<arr.length; i++){
		ret += arr[i];
	}
	return(ret);
}

//配列の平均値を返す
function array_ave(arr){
	let ret = array_sum(arr);
	if(arr.length > 0) ret = 1.0 * ret / arr.length;
	return(ret);
}

//パラメタをパース
function parseURLParams(){
	urlParams = new Object();
	var i;
	if(document.location.href.indexOf("?") > 0){
		var hrefarr = document.location.href.split("?");
		if(hrefarr.length == 2){
			var params = hrefarr[1].split("&");
			for(i=0; params[i]; i++){
				aparam = params[i].split("=");
				if(aparam.length == 2) urlParams[aparam[0]] = aparam[1];
			}
		}
	}
}

//与えたオブジェクトのページ内での座標を返す
function getObjectPos(tgt){
	let ret = new Object();
	let temprect = tgt.getBoundingClientRect();
	ret.x = window.pageXOffset + temprect.left;
	ret.y = window.pageYOffset + temprect.top;
	return(ret);
}

//計測用ミリセカンドを得る
function l_getTime(){
	return((new Date()).getTime());
}

//HTML上に配置したObjectのIDからSVG本体（ContentDocument）を返す
function getSVGFromID(id){
	return($("#" + id)[0].contentDocument);
}

//遷移先に送信Objectを渡してPOST
function com_postIt(theurl, sendobj){
	// 2024/04/22 modified by curations - start
	// let theform = $("<form method='post' action='" + theurl + "' id='frm_postIt' />");
	window.sessionStorage.setItem("cogevo_n_session_startedtask",'');
	let theform = $("<form method='get' action='" + theurl + "' id='frm_postIt' />");
	// 2024/04/22 modified by curations - end
	for(let k in sendobj){
		theform.append($("<input type='hidden' name='" + k + "' value='" + sendobj[k] +"' />"));
	}
	$("body").append(theform);
	$("#frm_postIt")[0].submit();
}

//StringからHTMLのタグを削除してテキストだけを取り出す
function com_removeHTMLTags(context){
	return(context.replace(/<("[^"]*"|'[^']*'|[^'">])*>/g,''));
}


//タスクコードからタスク名を返す
function getTaskNameFromCode(code){
	var ret = "";
	switch(code){
		case "kentoshiki": ret = "見当識"; break;
		case "trail": ret = "視覚探索"; break;
		case "twins": ret = "双子探し"; break;
		case "watch": ret = "ストップウォッチ"; break;
		case "lights": ret = "フラッシュライト"; break;
		case "card2": ret = "カード記憶"; break;
		case "story": ret = "ストーリー"; break;
		case "route": ret = "ルート99"; break;
		case "step": ret = "ステップ"; break;
		case "numstep": ret = "ナンバーステップ"; break;
		case "justfit": ret = "ジャストフィット"; break;
		case "color": ret = "色あて"; break;
		case "whereami": ret = "視点"; break;
		case "honey": ret = "ハニカムライト"; break;
		case "fruit": ret = "フルーツあつめ"; break;
		case "listenpic": ret = "きき絵"; break;
	}
	return(ret);
}

// 2024/04/22 modified by curations - start
//タスクコードからタスク名を返す
function getTaskNameFromCodeWithLang(name, enname, lang){
	var ret = "";
	// switch(code){
	// 	case "kentoshiki": ret = "_TSK_KENTOSHIKI"; break;
	// 	case "trail": ret = "_TSK_TRAIL"; break;
	// 	case "twins": ret = "_TSK_TWINS"; break;
	// 	case "watch": ret = "_TSK_WATCH"; break;
	// 	case "lights": ret = "_TSK_LIGHTS"; break;
	// 	case "card2": ret = "_TSK_CARD2"; break;
	// 	case "story": ret = "_TSK_STORY"; break;
	// 	case "route": ret = "_TSK_ROUTE"; break;
	// 	case "step": ret = "_TSK_STEPS"; break;
	// 	case "numstep": ret = "_TSK_NUMSTEP"; break;
	// 	case "justfit": ret = "_TSK_JUSTFIT"; break;
	// 	case "samegame": ret = "_TSK_SAMEGAME"; break;
	// 	case "color": ret = "_TSK_COLOR"; break;
	// 	case "whereami": ret = "_TSK_WHEREAMI"; break;
	// 	case "honey": ret = "_TSK_HONEY"; break;
	// 	case "fruit": ret = "_TSK_FRUIT"; break;
	// 	case "listenpic": ret = "_TSK_LISTENPIC"; break;
	// }
	// ret = T_GBTT(ret, null, lang)
	//タスク名はdbから取得するため、当メソッドは廃止
	switch(lang){
		case "en": ret = enname; break;
		case "ja": ret = name; break;
	}
	return(ret);
}
// 2024/04/22 modified by curations - end



//タスクコードからタスクの簡易解説を返す
function getTaskDescriptionFromCode(code, lang){
	var ret = "";
	switch(code){
		case "kentoshiki": ret = "_DESC_KENTOSHIKI"; break;
		case "trail": ret = "_DESC_TRAIL"; break;
		case "twins": ret = "_DESC_TWINS"; break;
		case "watch": ret = "_DESC_WATCH"; break;
		case "lights": ret = "_DESC_LIGHTS"; break;
		case "card2": ret = "_DESC_CARD2"; break;
		case "story": ret = "_DESC_STORY"; break;
		case "route": ret = "_DESC_ROUTE"; break;
		case "step": ret = "_DESC_STEPS"; break;
		case "numstep": ret = "_DESC_NUMSTEP"; break;
		case "justfit": ret = "_DESC_JUSTFIT"; break;
		case "samegame": ret = "_DESC_SAMEGAME"; break;	
		case "color": ret = "_DESC_COLORS"; break;
		case "whereami": ret = "_DESC_WHEREAMI"; break;
		case "honey": ret = "_DESC_HONEY"; break;
		case "fruit": ret = "_DESC_FRUIT"; break;
		case "listenpic": ret = "_DESC_LISTENPIC"; break;
	}
	ret = T_GBTT(ret, null, lang)
	return(ret);
}


//級の数字を算出　（0:5級　1:4級　...
function getKyuNo(idx){
	var ret = 0;
	if(idx >= 50) ret++;		//1:4級
	if(idx >= 80) ret++;		//2:3級
	if(idx >= 100) ret++;		//3:2級
	if(idx >= 110) ret++;		//4:1級
	if(idx >= 120) ret++;		//5:特級
	return(ret);
}



//結果コメント
//メッセージ用テキストを返す
function global_getResultMessageText(sc, idx, tname, uname, recentidx, highsc){
	var ret = "";
	var kyu = getKyuNo(idx) + 1;
	var kyu_recent = getKyuNo(recentidx) + 1;
	var tmpmessage;
	var keikouFlg = "";
	
	
	//ハイスコア更新
	if(!getIsEventUser() && sc > highsc && highsc > 0){
		tmpmessage = new Array(	"<font color='#ee0000'>" +  T_GBTT("_RES_HISCORE0", null, taskInfoObj.playLang) + "</font>",
								"<font color='#ee0000'>" +  T_GBTT("_RES_HISCORE1", null, taskInfoObj.playLang) + "</font>",
								"<font color='#ee0000'>" +  T_GBTT("_RES_HISCORE2", null, taskInfoObj.playLang) + "</font>",
								"<font color='#ee0000'>" +  T_GBTT("_RES_HISCORE3", null, taskInfoObj.playLang) + "</font>");
		ret += tmpmessage[Math.floor(Math.random() * tmpmessage.length)] + "<br>";
	}
	
	
	
	//いつもと比べて
	if(recentidx > 0 && !getIsEventUser()){
		if(kyu_recent > kyu){
			//いつもより悪かった
			tmpmessage = new Array(	T_GBTT("_RES_COMPARE00", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE01", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE02", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE03", null, taskInfoObj.playLang));
			keikouFlg += "0";
		}else if(kyu_recent < kyu){
			//いつもよりは良かった
			tmpmessage = new Array(	T_GBTT("_RES_COMPARE10", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE11", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE12", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE13", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE14", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE15", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE16", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE17", null, taskInfoObj.playLang));
			keikouFlg += "1";
		}else{
			//いつもどおり
			tmpmessage = new Array(	T_GBTT("_RES_COMPARE20", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE21", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE22", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE23", null, taskInfoObj.playLang),
									T_GBTT("_RES_COMPARE24", null, taskInfoObj.playLang));
			keikouFlg += "-";
		}
		ret += tmpmessage[Math.floor(Math.random() * tmpmessage.length)];
	}
	
	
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
	
	if(taskInfoObj.playLang == "ja"){
		if(keikouFlg == "01"){			//いつもより悪かったが良い結果だった接続詞
			ret += "ただ、";
		}else if(keikouFlg == "-0"){	//いつもと同じで結果がいまいちだった接続詞
			ret += "ただ、";
		}else if(keikouFlg == "10"){	//いつもより良かったが結果がいまいちだった接続詞
			ret += "ただ、";
		}
		ret += tmpmessage[Math.floor(Math.random() * tmpmessage.length)];
	}else if(taskInfoObj.playLang == "en"){
		if(keikouFlg == "01" || keikouFlg == "-0" || keikouFlg == "10"){
			ret += " But, ";
		}
		let tempmsg2 = tmpmessage[Math.floor(Math.random() * tmpmessage.length)];
		ret += tempmsg2.slice(0,1).toUpperCase() + tempmsg2.slice(1);
	}
	
	
	
	return(ret);
}