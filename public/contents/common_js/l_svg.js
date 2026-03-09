

//直線オブジェクトを返す
function svg_getLine(fx, fy, tx, ty, w, col, id, alp){
	let theline = document.createElementNS("http://www.w3.org/2000/svg", "line");
	svg_changeLine(theline, fx, fy, tx, ty, w, col, alp)
	if(id !== null) $(theline).attr("id", id);
	$(theline).attr("fill", "none");
	return(theline);
}


//直線オブジェクトのプロパティを変更する（変更しない項目はNULLで
function svg_changeLine(theline, fx, fy, tx, ty, w, col, alp){
	if(fx !== null) $(theline).attr("x1", fx);
	if(fy !== null) $(theline).attr("y1", fy);
	if(tx !== null) $(theline).attr("x2", tx);
	if(ty !== null) $(theline).attr("y2", ty);
	if(w !== null) $(theline).attr("stroke-width", w);
	if(col !== null) $(theline).attr("stroke", col);
	if(alp !== null) $(theline).attr("opacity", alp);
}


//折れ線オブジェクトを返す（xとyの座標オブジェクトが入った配列を指定
function svg_getPolyLine(points, w, col, id){
	let theline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
	svg_changeplyLine(theline, points, w, col);
	if(id !== null) $(theline).attr("id", id);
	$(theline).attr("fill", "none");
	return(theline);
}


//折れ線オブジェクトのプロパティを変更する
function svg_changeplyLine(theline, points, w, col){
	if(points !== null) $(theline).attr("points", svg_getPointList(points));
	if(col !== null) $(theline).attr("stroke", col);
	if(w !== null) $(theline).attr("stroke-width", w);
}


//多角形オブジェクトを返す（xとyの座標オブジェクトが入った配列を指定 たぶん閉じてなくてよい　塗り無しの場合はfcolにnull指定
function svg_getPolygon(points, w, lcol, fcol, id){
	let theline = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
	svg_changePolygon(theline, points, w, lcol, fcol);
	if(id !== null) $(theline).attr("id", id);
	return(theline);
}


//多角形オブジェクトのプロパティを変更する
function svg_changePolygon(theline, points, w, lcol, fcol){
	svg_changeplyLine(theline, points, w, lcol);
	if(fcol === null){
		$(theline).attr("fill", "none");
	}else{
		$(theline).attr("fill", fcol);
	}
}


//円弧オブジェクトを返す（中心座標、半径、fdo：開始角度　tdo；開始角度からの相対角度
function svg_getArch(cx, cy, r, fdo, tdo, w, lcol, fcol, id, alp){
	let thearch = document.createElementNS("http://www.w3.org/2000/svg", "path");
	svg_changeArch(thearch, cx, cy, r, fdo, tdo, w, lcol, fcol, alp);
	if(id !== null) $(thearch).attr("id", id);
	return(thearch);
}


//円弧オブジェクトのプロパティを変更する
function svg_changeArch(thearch, cx, cy, r, fdo, tdo, w, lcol, fcol, alp){
	if(cx !== null && cy !== null && r !== null && fdo !== null && tdo !== null) $(thearch).attr("d", svg_getArchD(cx, cy, r, fdo, tdo));
	if(w !== null) $(thearch).attr("stroke-width", w);
	if(lcol !== null) $(thearch).attr("stroke", lcol);
	if(fcol === null){
		$(thearch).attr("fill", "none");
	}else{
		$(thearch).attr("fill", fcol);
	}
	if(alp !== null) $(thearch).attr("opacity", alp);
}


//円オブジェクトを返す
function svg_getCircle(cx, cy, r, w, lcol, fcol, id, alp){
	let thecircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
	svg_changeCircle(thecircle, cx, cy, r, w, lcol, fcol, alp);
	if(id !== null) $(thecircle).attr("id", id);
	return(thecircle);
}


//円オブジェクトのプロパティを変更する
function svg_changeCircle(thecircle, cx, cy, r, w, lcol, fcol, alp){
	if(cx !== null) $(thecircle).attr("cx", cx);
	if(cy !== null) $(thecircle).attr("cy", cy);
	if(r !== null) $(thecircle).attr("r", r);
	if(w !== null) $(thecircle).attr("stroke-width", w);
	if(lcol !== null) $(thecircle).attr("stroke", lcol);
	if(fcol === null){
		$(thecircle).attr("fill", "none");
	}else{
		$(thecircle).attr("fill", fcol);
	}
	if(alp !== null) $(thecircle).attr("opacity", alp);
}


//矩形オブジェクトを返す
function svg_getRect(x, y, w, h, lcol, fcol, id){
	let therect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
	svg_changeRect(therect, x, y, w, h, lcol, fcol);
	if(id !== null) $(therect).attr("id", id);
	return(therect);
}


//矩形オブジェクトのプロパティを変更する
function svg_changeRect(therect, x, y, w, h, lcol, fcol){
	if(x !== null) $(therect).attr("x", x);
	if(y !== null) $(therect).attr("y", y);
	if(w !== null) $(therect).attr("width", w);
	if(h !== null) $(therect).attr("height", h);
	if(w !== null) $(therect).attr("stroke-width", w);
	if(lcol !== null) $(therect).attr("stroke", lcol);
	if(fcol === null){
		$(therect).attr("fill", "none");
	}else{
		$(therect).attr("fill", fcol);
	}
}






//補助ユーティリティ		//////////////////////////////////////////

//度数から座標を返す
function svg_getPosBy360(d){
	var rad = d / 360 * (Math.PI * 2);
	var ret = new Object();
	ret.x = Math.cos(rad);
	ret.y = Math.sin(rad);
	return(ret);
}


//x,yオブジェクトのリストから座標セット（テキスト）を返す
function svg_getPointList(points){
	let pointstxt = "";
	for(i=0; i<points.length; i++){
		if(pointstxt != "") pointstxt += " ";
		pointstxt += points[i].x + "," + points[i].y;
	}
	return(pointstxt);
}


//円弧オブジェクトのd値を返す
function svg_getArchD(cx, cy, r, fdo, tdo){
	let startPos = svg_getPosBy360(fdo);
	let endPos = svg_getPosBy360(fdo + tdo);
	let tempD = new Array();
	tempD.push("M");
	tempD.push(startPos.x * r + cx);	//開始位置
	tempD.push(startPos.y * r + cy);	//開始位置
	tempD.push("A");
	tempD.push(r);						//X半径
	tempD.push(r);						//Y半径
	tempD.push(0);						//傾き
	if(tdo >= 180){
		tempD.push(1);					//180度以上
	}else{
		tempD.push(0);					//180度未満
	}
	tempD.push(1);						//時計回り
	tempD.push(endPos.x * r + cx);		//終了位置
	tempD.push(endPos.y * r + cy);		//終了位置
	return(tempD.join(" "));
}





















