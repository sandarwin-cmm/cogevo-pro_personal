var snd_preLoadCallbackFunc;		//音声プリロード時のコールバック
var snd_preLoader;					//snd_preLoader
var snd_naList;						//ナレーションのオブジェクトリスト
var snd_naInstance;					//ナレーション再生中のインスタンス
var snd_naIndex;					//ナレーションのインデックス
var snd_naWaiterID;					//ナレーションの再生待機用ID
var snd_naOneFinishCallBack;		//ナレーションリスト1個ずつ再生後のコールバック
var snd_naCompleteCallback;			//ナレーションリスト全再生完了時のコールバック
var snd_bgmInstance;				//BGMインスタンス
var snd_seInstance;					//SEインスタンス


//音声ファイルロード
function snd_preLoadSounds(folder, sndlist, func){
	var i;
	var manifest = new Array();
	snd_preLoadCallbackFunc = func;
	snd_preLoader = new createjs.LoadQueue(false);
	snd_preLoader.installPlugin(createjs.Sound);
	snd_preLoader.addEventListener("complete", snd_preLoadsounds_complete);
	snd_preLoader.addEventListener("error", snd_preLoadsounds_error);
	snd_preLoader.addEventListener("fileerror", snd_preLoadsounds_error);
	for(i=0; i<sndlist.length; i++){
		manifest.push({id:sndlist[i], src: folder + "/" + sndlist[i] + ".mp3"});
	}
	snd_preLoader.loadManifest(manifest);
}
function snd_preLoadsounds_complete(){
	snd_preLoader.removeEventListener("complete", snd_preLoadsounds_complete);
	snd_preLoader = null;
	if(snd_preLoadCallbackFunc){
		var tmpfunc = snd_preLoadCallbackFunc;
		snd_preLoadCallbackFunc = null;
		tmpfunc();
	}
}
function snd_preLoadsounds_error(ev){
	console.log(ev);
}


//SE系	////////

//単発SEを流す
function snd_playSE(sndid, vol){
	let tempse = createjs.Sound.play(sndid);
	if(vol) tempse.volume = vol;
}

//コールバック付きで単発SEを流す（再生が重なるとCBが上書きされるので注意
function snd_PlaySE_CB(sndid, func){
	snd_seFinishCallBack = null
	snd_seInstance = createjs.Sound.play(sndid);
	snd_seInstance.addEventListener("complete", snd_PlaySE_CB_after);
	if(func) snd_seFinishCallBack = func;
}
function snd_PlaySE_CB_after(){
	snd_seInstance.removeEventListener("complete", snd_PlaySE_CB_after);
	snd_seInstance = null;
	if(snd_seFinishCallBack !== null) snd_seFinishCallBack();
	snd_seFinishCallBack = null;
}

//遅れて単発SEを流す（重なると後のものは無視される
function snd_playSE_delay(sndid, delay){
	if(snd_seWaitTimer) return;
	snd_seKeepSndname = sndid;
	snd_seWaitTimer = setTimeout(snd_playSE_delay_play, delay);
}
function snd_playSE_delay_play(){
	clearTimeout(snd_seWaitTimer);
	snd_seWaitTimer = null;
	snd_playSE(snd_seKeepSndname);
}

//再生位置をオフセットしDurationを設定してSEを鳴らす
function snd_playSE_OffsetDuration(sndid, offset, duration, func){
	snd_seFinishCallBack = null
	snd_seInstance = createjs.Sound.createInstance(sndid, offset, duration);
	snd_seInstance.play();
	setTimeout(snd_playSE_OffsetDuration_after, duration);
	if(func) snd_seFinishCallBack = func;
}
function snd_playSE_OffsetDuration_after(){
	snd_seInstance = null;
	if(snd_seFinishCallBack){
		let thefunc = snd_seFinishCallBack;
		snd_seFinishCallBack = null;
		thefunc();
	}
}

//単発以外のSEを止める
function snd_forseStopSE(){
	snd_seFinishCallBack = null;
	if(snd_seInstance) snd_seInstance.stop();
}



//NA系	/////////////////////////////////////////////////////////

//NAリストを初期化
function snd_initNAList(){
	snd_naList = new Array();
}


//NAリストに音声情報を追加
function snd_addSoundInfoToNAList(sndid, waittime){
	var obj = new Object();
	obj.soundID = sndid;
	obj.waitTime = waittime;
	snd_naList.push(obj);
}


//NAリストの再生開始
function snd_startNA(callback, onecallback){
	if(snd_naList && snd_naList.length){
		snd_naIndex = 0;
		snd_startOneNAWait();
		if(callback) snd_naCompleteCallback = callback;
		if(onecallback) snd_naOneFinishCallBack = onecallback;
	}
}
function snd_startOneNAWait(){
	if(snd_naList[snd_naIndex]["waitTime"] > 0){
		snd_naWaiterID = setTimeout(snd_playOneNA, snd_naList[snd_naIndex]["waitTime"]);
	}else{
		snd_playOneNA();
	}
}
function snd_playOneNA(){
	snd_naWaiterID = null;
	snd_naInstance = createjs.Sound.play(snd_naList[snd_naIndex]["soundID"]);
	snd_naInstance.addEventListener("complete", snd_playOneNA_after);
}
function snd_playOneNA_after(){
	if(snd_naInstance) snd_naInstance.removeEventListener("complete", snd_playOneNA_after);
	snd_naInstance = null;
	if(snd_naOneFinishCallBack) snd_naOneFinishCallBack(snd_naIndex);
	snd_naIndex++;
	if(snd_naList.length > snd_naIndex){
		snd_startOneNAWait();
	}else{
		if(snd_naCompleteCallback){
			snd_naCompleteCallback();
			snd_naCompleteCallback = null;
		}
		if(snd_naOneFinishCallBack) snd_naOneFinishCallBack = null;
		snd_naList = null;
	}
}


//NAリストの再生停止
function snd_stopNA(){
	if(snd_naWaiterID){
		clearInterval(snd_naWaiterID);
	}
	if(snd_naInstance){
		snd_naInstance.stop();
		snd_naInstance = null;
	}
}


//BGM系	/////////////////////////////////////////////////////////

//BGM再生開始
function snd_startBGM(id, vol){
	if(!vol) vol = 0.5;
	snd_stopBGM();
	var ppc = new createjs.PlayPropsConfig().set({loop: -1, volume: vol});
	snd_bgmInstance = createjs.Sound.play(id, ppc);
}


//BGM停止
function snd_stopBGM(){
	if(snd_bgmInstance){
		snd_bgmInstance.stop();
		snd_bgmInstance = null;
	}
}





