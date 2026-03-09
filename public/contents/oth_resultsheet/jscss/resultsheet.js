var set_dataurl = '';		//表示データ取得用APIのURL
var set_imgdir = 'img/';
var svg_check_timer;
var model_sheet1;
var cnt_svgimg;		//Loaded SVG Counter
var all_svgimg;		//All SVG Count
var sheetdata;
var userlang = "ja";

$(function() {
	all_svgimg = 0;
	cnt_svgimg = 0;
	model_sheet1 = $("#div_printmodel1");
	$("#div_printmodel1").remove();
	if(window.location.href.indexOf("/cogevo_n/") != -1){
		//開発環境
		set_dataurl = "testjson.json";
	}

    $.ajax({
        url: set_dataurl,
        type: "get",
        contentType: 'application/json',
    }).done(function(data, textStatus, jqXHR){

        sheetdata = data;
        console.log(sheetdata);

        if(sheetdata.length == 1){
            $("#bt_bigsmall").remove();
            model_sheet1.removeClass("div_thumbnail");
        }
        for(s=0; s<sheetdata.length; s++){
            if(sheetdata[s]["drawchart"]) all_svgimg++;
        }

        let flg_showqrcheckbox = false;
        for(s=0; s<sheetdata.length; s++){
            var tmpmodel = model_sheet1.clone();
            $(tmpmodel).prop("id", "thesheet1_" + s);
            $("#div_sheetcase").append(tmpmodel);
            drawOneSheet(sheetdata[s], tmpmodel, s);
            if(sheetdata[s].drawchart) flg_showqrcheckbox = true;
        }
        $(".qr_ininfocase").hide();
        $("#lab_tanoqr").hide();
        if(flg_showqrcheckbox){
        	$("#lab_tanoqr").show();
        	$("#chk_tanoqr").on("change", changeDrawTanoQR);
        }else{
        	$("#bt_draw_ave").on("change", changeDrawAverage);
        }

        var now = new Date();
        var nowtxt = now.getFullYear().toString() + "/" + zeroPadding(now.getMonth() + 1, 2) + "/" + zeroPadding(now.getDate(), 2) + " " + zeroPadding(now.getHours(), 2) + ":" + zeroPadding(now.getMinutes(), 2);
        $(".printtime").html(nowtxt);

    }).fail(function(jqXHR, textStatus, errorThrown){
        console.log(jqXHR);
    });
});


function drawOneSheet(tgtdata, tgtdiv, sheetno){
	var flg_drv = false;
	userlang = "ja";
	if(tgtdata["lang"] && tgtdata["lang"] != "ja") userlang = tgtdata["lang"];
	$(tgtdiv).addClass("langcase");		//シートのケースに言語を指定
	$(tgtdiv).data("lang", userlang);
	$(tgtdiv).addClass("lang_" + userlang);
	
	if(tgtdata["drawchart"]){
		$(tgtdiv).find(".svg_thechart")[0].onload = checkAllSVGLoaded;
		$(tgtdiv).find(".svg_thechart").prop("data", "img/chartbase_" + userlang + ".svg");
		if(tgtdata["records"].length == 3 && tgtdata["records"][0].taskcode == "honey" && tgtdata["records"][1].taskcode == "listenpic" && tgtdata["records"][2].taskcode == "fruit"){
			//DrivingCogevoの場合
			flg_drv = true;
			$(tgtdiv).find(".p_chartlegend.driving3").show();
			$(tgtdiv).find(".p_chartlegend.balance5").hide();
		}else{
			$(tgtdiv).find(".p_chartlegend.driving3").hide();
			$(tgtdiv).find(".p_chartlegend.balance5").show();
		}
	}else{
		$(tgtdiv).find(".div_chartcase").remove();
		$(tgtdiv).find(".div_alltaskcase").addClass("nochart");
		$(tgtdiv).find(".p_chartlegend").remove();
	}
	
	$(tgtdiv).find(".username").html(tgtdata["usernickname"]);
	$(tgtdiv).find(".recorddate").html(tgtdata["recorddate"].replace(/\-/g, "/"));
	$(tgtdiv).find(".recordtype").html(tgtdata["recordtype"]);
	$(tgtdiv).find(".div_username").html(T_GBTT("_SHEET_HISRECORD", tgtdata["usernickname"], userlang));	///★
	
	var aveindex = 0;
	var sumscore = 0;
	var sumindex = 0;
	for(i=0; i<tgtdata["records"].length; i++){
		var onerec = tgtdata["records"][i];
		var categoryInfo = getCategoryInfo(onerec["category"]);
		var onecase = $('<div class="div_taskcase flexcase flexcase_left" />');
		if(flg_drv){
			onecase.addClass(onerec["taskcode"]);
		}else{
			onecase.addClass(categoryInfo["shortcode"]);
		}
		var tasknamediv = $('<div class="div_tasknamecase"><div class="div_categoryname"></div><div class="div_taskname"></div></div>');
		tasknamediv.find(".div_categoryname").html(T_GBTT(categoryInfo["categoryname"], null, userlang));
		tasknamediv.find(".div_taskname").html(trans_getTaskNameWithCode(onerec["taskcode"], userlang));
		onecase.append(tasknamediv);
		var taskresultdiv = $('<div class="div_taskresult" />');
		taskresultdiv.append($('<img src="' + set_imgdir+ 'img_grade' + onerec["rank"] + "_" + userlang + '.png" />'));
		var scoretable = $('<table><tr><th>' + T_GBTT("_SHEET_INDEX", null, userlang) + 
						   '</th><td class="task_index"></td></tr><tr><th>' + T_GBTT("_SHEET_SCORE", null, userlang) + 
						   '</th><td class="task_score"></td></tr><tr><th>' + T_GBTT("_SHEET_TIME", null, userlang) + '</th><td class="task_time"></td></tr></table>');
		scoretable.find(".task_index").html(onerec["index"].toFixed(1));
		scoretable.find(".task_score").html(onerec["score"].toString());
		scoretable.find(".task_time").html(onerec["time"]);
		taskresultdiv.append(scoretable);
		onecase.append(taskresultdiv);
		onecase.append($('<div class="div_taskcomment"><p>' + onerec["comment"] + '</p></div>'));
		$(tgtdiv).find(".div_alltaskcase").append(onecase);
		if(tgtdata["drawchart"]){
			var tmpbr = "<br>";
			if(flg_drv){
				//DrivingCogevoの場合
				if(onerec["taskcode"] == "honey") tmpbr = "　";
				$(tgtdiv).find(".p_chartlegend." + onerec["taskcode"]).children(".now").html(T_GBTT("_SHEET_CURRENT", null, userlang) + "：" + onerec["index"].toFixed(1) + tmpbr);
				$(tgtdiv).find(".p_chartlegend." + onerec["taskcode"]).children(".ave").html(T_GBTT("_SHEET_TREND", null, userlang) + "：" + onerec["index_ave"].toFixed(1));
			}else{
				//5種バランスの場合
				if(categoryInfo["shortcode"] == "keikaku") tmpbr = "　";
				$(tgtdiv).find(".p_chartlegend." + categoryInfo["shortcode"]).children(".now").html(T_GBTT("_SHEET_CURRENT", null, userlang) + "：" + onerec["index"].toFixed(1) + tmpbr);
				$(tgtdiv).find(".p_chartlegend." + categoryInfo["shortcode"]).children(".ave").html(T_GBTT("_SHEET_TREND", null, userlang) + "：" + onerec["index_ave"].toFixed(1));
			}
		}
		aveindex += onerec["index"];
		sumscore += onerec["score"];
		sumindex += culcIndex60(onerec["taskcode"], onerec["score"]);
	}
	if(tgtdata["records"].length > 1){
		aveindex = aveindex / tgtdata["records"].length;
		var kyuno = getKyuNo(aveindex);
		$(tgtdiv).find(".tr_evaluation .evaluation").append($('<img src="' + set_imgdir + 'img_grade' + kyuno + "_" + userlang + '.png" />'));
	}else{
		$(tgtdiv).find(".tr_evaluation").remove();
	}
	$(tgtdiv).find(".additionalinfo").html("s:" + sumscore + " / i:" + sumindex.toFixed(2));
	
	trans_translateWithClassOnSheet();
	trans_translateWithClass(userlang);
}


//SVGが全部読み込まれたかどうかを判断
function checkAllSVGLoaded(){
	cnt_svgimg++;
	if(cnt_svgimg == all_svgimg){
		for(s2=0; s2<sheetdata.length; s2++){
			if(sheetdata[s2]["drawchart"]){
				drawChart($("#thesheet1_" + s2), sheetdata[s2]);
				drawTanoQR($("#thesheet1_" + s2), sheetdata[s2]);
			}
		}
		$("#bt_draw_ave").on("change", changeDrawAverage);
	}
}


//カテゴリー名と短縮コードを返す
function getCategoryInfo(catno){
	var catinfolist = [
			{ "categoryname": "", "shortcode": "" },
			{ "categoryname": "_SHEET_ORIENTATION", "shortcode": "kentoshiki" },
			{ "categoryname": "_SHEET_ATTENTION", "shortcode": "chui" },
			{ "categoryname": "_SHEET_MEMORY", "shortcode": "kioku" },
			{ "categoryname": "_SHEET_PLAN", "shortcode": "keikaku" },
			{ "categoryname": "_SHEET_SPACE", "shortcode": "kukan" }
		]
	if(catno < catinfolist.length){
		return(catinfolist[catno]);
	}else{
		return({ "categoryname": "", "shortcode": "" });
	}
}


//「現在」の有無を切り替える
function changeDrawAverage(){
	for(s2=0; s2<sheetdata.length; s2++){
		if(sheetdata[s2]["drawchart"]){
			var thesvg = $($("#thesheet1_" + s2).find(".svg_thechart")[0].contentDocument).children("svg");
			if($("#bt_draw_ave").is(":checked")){
				thesvg.find("#chart_ave").show();
				thesvg.find("#grp-now").show();
				thesvg.find("#grp-ave").show();
				$(".p_chartlegend .ave").show();
			}else{
				thesvg.find("#chart_ave").hide();
				thesvg.find("#grp-now").hide();
				thesvg.find("#grp-ave").hide();
				$(".p_chartlegend .ave").hide();
			}
		}
		if($("#bt_draw_ave").is(":checked")){
			$(".div_taskcomment p").show();
		}else{
			$(".div_taskcomment p").hide();
		}
	}
}


//チャートを描画する
function drawChart(tgtdiv, tgtdata){
	var angles = [126,54,342,270,198];
	var thesvg = $($(tgtdiv).find(".svg_thechart")[0].contentDocument).children("svg");
	var records = tgtdata["records"].slice(0);
	var flg_drv = false;
	records.sort(compareTasks);
	console.log(records);
	if(records.length == 3 && records[0].taskcode == "honey" && records[1].taskcode == "listenpic" && records[2].taskcode == "fruit"){
		//Driving Cogevoの場合
		flg_drv = true;
		angles = [270, 30, 150];
		thesvg.find("#grp-five").hide();
		thesvg.find("#grp-three").show();
	}else{
		thesvg.find("#grp-five").show();
		thesvg.find("#grp-three").hide();
	}
	
	var posdata = new Array();
	var points = "";
	var posdata_ave = new Array();
	var points_ave = "";
	for(i=0; i<records.length; i++){
		if(!records[i]["index_ave"]) records[i]["index_ave"] = 0;
		if(records[i]["index_ave"] > 150) records[i]["index_ave"] = 150;
		if(!records[i]["index"]) records[i]["index"] = 0;
		if(records[i]["index"] > 150) records[i]["index"] = 150;
		posdata_ave.push(getPosBy360(angles[i]));
		posdata_ave[i].x = posdata_ave[i].x * (records[i]["index_ave"] / 150.0) * 90.0 + 131;
		posdata_ave[i].y = posdata_ave[i].y * (records[i]["index_ave"] / 150.0) * 90.0 + 128;
		if(i > 0) points_ave += " ";
		points_ave += posdata_ave[i].x + "," + posdata_ave[i].y;
		posdata.push(getPosBy360(angles[i]));
		posdata[i].x = posdata[i].x * (records[i]["index"] / 150.0) * 90.0 + 131;
		posdata[i].y = posdata[i].y * (records[i]["index"] / 150.0) * 90.0 + 128;
		if(i > 0) points += " ";
		points += posdata[i].x + "," + posdata[i].y;
	}
	var avechart = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
	$(avechart).attr("id", "chart_ave");
	$(avechart).attr("points", points_ave);
	$(avechart).attr("fill", "rgba(54,171,21,0.4)");
	$(avechart).attr("stroke", "rgba(54,171,21,0.8)");
	$(avechart).attr("stroke-width", 1);
	$(avechart).attr("stroke-linecap", "round");
	$(avechart).attr("stroke-linejoin", "round");
	$(thesvg).append(avechart);
	var chart = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
	$(chart).attr("id", "chart_new");
	$(chart).attr("points", points);
	$(chart).attr("fill", "none");
	$(chart).attr("stroke", "rgba(255,0,0,1)");
	$(chart).attr("stroke-width", 1.5);
	$(chart).attr("stroke-linecap", "round");
	$(chart).attr("stroke-linejoin", "round");
	$(thesvg).append(chart);
	
	for(i=0; i<posdata.length; i++){
		var onepoint = document.createElementNS("http://www.w3.org/2000/svg", "circle");
		$(onepoint).attr("id", "dots_new");
		$(onepoint).attr("cx", posdata[i].x);
		$(onepoint).attr("cy", posdata[i].y);
		$(onepoint).attr("r", 2.5);
		$(onepoint).attr("fill", "rgba(255,0,0,1)");
		$(thesvg).append(onepoint);
	}
}


//得点チャートを描画する見本
function drawScoreChart(tgtsvg, centerx, centery, sc0, sc1, sc2, sc3, st_col, st_w, dash, ptr){
	var i;
	var tempscarr = [sc0, sc1, sc3, sc2];	//並び順を入れ替える
	var tmpdo = [225, 315, 45, 135];		//角度を指定
	var posdata = new Array();
	var points = "";
	for(i=0; i<tempscarr.length; i++){
		if(tempscarr[i]){
			tempscarr[i] = parseFloat(tempscarr[i]);
		}else{
			tempscarr[i] = 0;
		}
		posdata.push(getPosBy360(tmpdo[i]));
		posdata[i].x = posdata[i].x * (tempscarr[i] / 5) * 97.5 + centerx;
		posdata[i].y = posdata[i].y * (tempscarr[i] / 5) * 97.5 + centery;
		if(i > 0) points += " ";
		points += posdata[i].x + "," + posdata[i].y;
	}
	var onechart = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
	$(onechart).attr("points", points);
	$(onechart).attr("fill", "none");
	$(onechart).attr("stroke", st_col);
	$(onechart).attr("stroke-width", st_w);
	$(onechart).attr("stroke-linecap", "round");
	$(onechart).attr("stroke-linejoin", "round");
	if(dash) $(onechart).attr("stroke-dasharray", dash);
	$(tgtsvg).append(onechart);
	
	//ポイントに●を描画する場合
	if(ptr){
		for(i=0; i<posdata.length; i++){
			var onepoint = document.createElementNS("http://www.w3.org/2000/svg", "circle");
			$(onepoint).attr("cx", posdata[i].x);
			$(onepoint).attr("cy", posdata[i].y);
			$(onepoint).attr("r", ptr);
			$(onepoint).attr("fill", st_col);
			$(tgtsvg).append(onepoint);
		}
	}
}


//TANO用QR描画
function drawTanoQR(tgtdiv, tgtdata){
	var records = tgtdata["records"].slice(0);
	records.sort(compareTasks);
	var ranktxt = "";
	for(let i in records){
		ranktxt += (parseInt(records[i].rank,10) + 1);
	}
	let datearr = tgtdata["recorddate"].split(" ")[0].split("-");
	let timearr = tgtdata["recorddate"].split(" ")[1].split(":");
	let datetxt = datearr[0] + zeroPadding(parseInt(datearr[1],10), 2) + zeroPadding(parseInt(datearr[2],10), 2);
	datetxt += zeroPadding(parseInt(timearr[0],10), 2) + zeroPadding(parseInt(timearr[1],10), 2);

	let qrtxt = "zzbcare-" + encodeURI(tgtdata["username"]) + "-" + ranktxt + "-" + datetxt + "xx";		//ここでQRコードの文字列確定

	$(tgtdiv).find(".qr_ininfocase").empty();
	$(tgtdiv).find(".qr_ininfocase").qrcode({text: qrtxt, width: 80, height: 80, foreground: "#009fe8"});
}


//TANO用QRの表示管理
function changeDrawTanoQR(){
	if($("#chk_tanoqr").is(":checked")){
		$(".qr_ininfocase").show();
	}else{
		$(".qr_ininfocase").hide();
	}
}



//タスクをカテゴリー順に並べる
function compareTasks(a, b){
	var ret = 0;
	if(a.category > b.category){
		ret = 1;
	}else if(a.category < b.category){
		ret = -1;
	}else if(a.taskcode > b.taskcode){
		ret = 1;
	}else if(a.taskcode < b.taskcode){
		ret = -1;
	}
	return(ret);
}


//印刷ボタン
function printSheets(){
	window.print();
}


//ウインドウを閉じる
function closeSheetWindow(){
	window.close();
}


//シートの表示倍率を変える
function changeSheetSize(){
	if($($(".a4portrait")[0]).hasClass("div_thumbnail")){
		$(".a4portrait").removeClass("div_thumbnail");
	}else{
		$(".a4portrait").addClass("div_thumbnail");
	}
}


//ゼロパディング
function zeroPadding(no, cnt){
	var ret = "0000000000000" + no;
	return(ret.slice(cnt * -1));
}


//度数から座標を返す
function getPosBy360(d){
	var rad = d / 360 * (Math.PI * 2);
	var ret = new Object();
	ret.x = Math.cos(rad);
	ret.y = Math.sin(rad);
	return(ret);
}


//ブラウザの判定
function checkUserBrowser(){
	var ua = window.navigator.userAgent.toLowerCase();
	if(ua.indexOf("edge") !== -1 || ua.indexOf("edga") !== -1 || ua.indexOf("edgios") !== -1) {
		return("Edge");
	}else if(ua.indexOf("opera") !== -1 || ua.indexOf("opr") !== -1) {
		return("Opera");
	}else if(ua.indexOf("chrome") !== -1 || ua.indexOf("crios") !== -1) {
		return("Chrome");
	}else if(ua.indexOf("firefox") !== -1 || ua.indexOf("fxios") !== -1) {
		return("Firefox");
	}else if(ua.indexOf("safari") !== -1) {
		return("Safari");
	}else if(ua.indexOf("msie") !== -1 || ua.indexOf("trident") !== -1) {
		return("IE");
	}else{
		return("other");
	}
}


//OSの判定
function checkUserOS(){
	var ua = window.navigator.userAgent.toLowerCase();
	if(ua.indexOf("windows nt") !== -1) {
		return("Windows");
	}else if(ua.indexOf("android") !== -1) {
		return("Android");
	}else if(ua.indexOf("iphone") !== -1 || ua.indexOf("ipad") !== -1) {
		return("iOS");
	}else if(ua.indexOf("mac os x") !== -1) {
		return("MacOS");
	}else{
		return("other");
	}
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


//60歳の指数を算出
function culcIndex60(tcode, score){
	var thedata = {
		kentoshiki:[332,85.98],
		trail:[264,65.58],
		twins:[175,89],
		watch:[38,58],
		lights:[380,182.01],
		card2:[108,33.59],
		story:[220,58.27],
		route:[247,65.68],
		step:[240,66.53],
		numstep:[240,63.17],
		justfit:[367,102.2],
		samegame:[912,380],
		honey:[1600,240],
		listenpic:[300,45],
		fruit:[145,21.75]
	}
	var ret = (10.0 * (score - thedata[tcode][0]) / thedata[tcode][1] + 50.0) * 2.0;
	if(ret < 0) ret = 0;
	return(ret);
}






