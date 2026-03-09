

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
	"_TSK_KENTOSHIKI":{"ja":"見当識","en":"Orientation"},
	"_TSK_TRAIL":{"ja":"視覚探索","en":"Trail Making"},
	"_TSK_TWINS":{"ja":"双子探し","en":"Twins"},
	"_TSK_WATCH":{"ja":"ストップウォッチ","en":"Stopwatch"},
	"_TSK_LIGHTS":{"ja":"フラッシュライト","en":"Flashing Lights"},
	"_TSK_CARD2":{"ja":"カード記憶","en":"Remember the Cards"},
	"_TSK_STORY":{"ja":"ストーリー","en":"The Story"},
	"_TSK_ROUTE":{"ja":"ルート99","en":"Route 99"},
	"_TSK_STEPS":{"ja":"ステップ","en":"Footsteps"},
	"_TSK_NUMSTEP":{"ja":"ナンバーステップ","en":"Number Steps"},
	"_TSK_JUSTFIT":{"ja":"ジャストフィット","en":"Same Shape"},
	"_TSK_SAMEGAME":{"ja":"さめがめ","en":"Same Game"},
	"_TSK_COLOR":{"ja":"色あて","en":"Colors"},
	"_TSK_HONEY":{"ja":"ハニカムライト","en":"Honeycomb Lights"},
	"_TSK_FRUIT":{"ja":"フルーツあつめ","en":"Fruits Collector"},
	"_TSK_LISTENPIC":{"ja":"きき絵","en":"Listen and Touch"},
	"_TSK_WHEREAMI":{"ja":"視点","en":"Where am I?"},
	"_G_ERR_TASK":{"ja":"通信エラーが発生いたしました。\\nメニュー画面でもう一度操作し、タスクをやり直してください。","en":"A communication error occurred. \\nReturn to the Menu Screen and select the task again."},
	"_G_ERR_RETRY":{"ja":"リトライのリクエストが受け付けられませんでした。\\nメニューに戻ります。","en":"The retry request was rejected. \\nReturning to the Menu Screen."},
	"_G_ERR_BADURL":{"ja":"URLが正しくありません。\\nメニュー画面に戻ります。","en":"The URL is invalid. \\nReturning to the Menu Screen."},
	"_COM_ERR_RELOAD":{"ja":"タスク利用中の再読み込みはできません。\\nメニュー画面に戻ります。","en":"The task cannot be reloaded while it is in progress. \\nReturning to the Menu Screen."},
	"_COM_ERR_NOINFO":{"ja":"タスク情報がありません。\\nメニュー画面に戻ります。","en":"No task information is available. \\nReturning to the Menu Screen."},
	"_DESC_ERR_DISABLE":{"ja":"この画面にはアクセスできません。\\nメニュー画面に戻ります。","en":"You do not have access to this screen. \\nReturning to the Menu Screen."},
	"_COM_ERR":{"ja":"予期せぬエラーが発生しました。\\nメニュー画面に戻ります。","en":"An unexpected error has occurred. \\nReturning to the Menu Screen."},
	"_RES_ERR_RELOAD":{"ja":"URLが正しくないか誤った操作です。\\nブラウザでの「戻る」や「再読込」等の操作は使わないでください。\\nメニュー画面に戻ります。","en":"Either the URL or operation is invalid. \\nDo not use your browser's back/refresh button. \\nReturning to the Menu Screen."},
	"_W_RECORD":{"ja":"記録","en":"Records"},
	"_W_INDEX":{"ja":"指数","en":"Index"},
	"_W_SECOND":{"ja":"秒","en":"Seconds"},
	"_RES_HISCORE0":{"ja":"おめでとうございます。最高点更新です！","en":"Congratulations! This is your new high score!"},
	"_RES_HISCORE1":{"ja":"素晴らしい！ご自身の最高得点です。","en":"Wonderful! This is your highest score."},
	"_RES_HISCORE2":{"ja":"これまでの最高点です。やりましたね！","en":"This is the highest score so far. Well done!"},
	"_RES_HISCORE3":{"ja":"エクセレント！自身最高点更新です。","en":"Excellent! This is your new high score!"},
	"_RES_COMPARE00":{"ja":"普段通りの実力が出せなかったのかもしれません。","en":"Perhaps you weren't able to work at your normal capability today."},
	"_RES_COMPARE01":{"ja":"ケアレスミスでしょうか。普段よりはやや低めでした。","en":"Might you have made some careless mistakes? The score is a little lower than usual."},
	"_RES_COMPARE02":{"ja":"いつもはもっと良いのでちょっとしたミスかもしれませんね。","en":"You usually perform better than this, so you might have made a small mistake this time. "},
	"_RES_COMPARE03":{"ja":"通常より少し調子が悪かったでしょうか。","en":"You don't seem to be performing as well as you usually do."},
	"_RES_COMPARE10":{"ja":"普段より優れた結果で良い傾向です。","en":"You performed better than you usually do. You are moving in the right direction."},
	"_RES_COMPARE11":{"ja":"結果は上向きです。この調子です。","en":"Your results are moving upwards. Keep up the good work."},
	"_RES_COMPARE12":{"ja":"最近の記録より良い結果です。いい感じですね。","en":"This outcome is better than your most recent scores. Looks good."},
	"_RES_COMPARE13":{"ja":"いつもよりも良い結果が出ましたね。","en":"This outcome is even better than usual."},
	"_RES_COMPARE14":{"ja":"普段の平均より良い点数でした。","en":"This score is better than your average."},
	"_RES_COMPARE15":{"ja":"いつも以上に良い結果です。","en":"This is a better outcome than usual."},
	"_RES_COMPARE16":{"ja":"最近の記録に比べて良い結果でした。","en":"Compared to your recent scores, this is a good outcome."},
	"_RES_COMPARE17":{"ja":"普段より良い傾向を感じさせる結果です。","en":"This outcome makes it seem like you are becoming better than you have been."},
	"_RES_COMPARE20":{"ja":"普段通りの力をだせましたね。","en":"You did as well as you usually do."},
	"_RES_COMPARE21":{"ja":"いつもどおりの実力が出せましたね。","en":"Your capability today was as usual."},
	"_RES_COMPARE22":{"ja":"最近の平均とほぼ同じ安定した結果です。","en":"Your result is consistent with your recent average."},
	"_RES_COMPARE23":{"ja":"普段通りの安定した点数でした。","en":"This score is consistent with what you normally get."},
	"_RES_COMPARE24":{"ja":"いつもどおりの結果を出すことができました。","en":"You were able to get a result like you usually do."},
	"_RES_PRAISE10":{"ja":"慣れてくると点数もアップします。","en":"As you get used to it, your score will improve."},
	"_RES_PRAISE11":{"ja":"次回はより頑張ってみましょう。","en":"Next time, see if you can try a little bit harder."},
	"_RES_PRAISE12":{"ja":"次はより高得点を目指せそうです。","en":"It seems like you can aim for an even higher score next time."},
	"_RES_PRAISE13":{"ja":"次はもっと良い得点が取れそうです。","en":"It seems like you can get an even higher score next time."},
	"_RES_PRAISE14":{"ja":"これから向上していけそうです。","en":"It seems like your scores could be heading upwards from here."},
	"_RES_PRAISE20":{"ja":"まだまだ伸びしろがありそうです。","en":"It seems like you can still make some improvement."},
	"_RES_PRAISE21":{"ja":"まずまずの点数でした。","en":"Your score wasn't bad."},
	"_RES_PRAISE22":{"ja":"悪くない結果ですが、まだまだ上を目指せそうです。","en":"This wasn't a bad result, but it seems like you can still aim higher."},
	"_RES_PRAISE30":{"ja":"標準に近い良い結果でした。","en":"This is a good result and is close to average."},
	"_RES_PRAISE31":{"ja":"なかなか良い点数です。","en":"This is quite a good score."},
	"_RES_PRAISE32":{"ja":"このくらいの点数が継続して出ていれば安心です。","en":"This is a strong score, so keep up the good work!"},
	"_RES_PRAISE33":{"ja":"同世代と比べても遜色のない成績です。","en":"This is not an inferior result compared to those of others in your generation."},
	"_RES_PRAISE34":{"ja":"標準に近く、悪くない点数です。","en":"This is not a bad score and is close to normal."},
	"_RES_PRAISE40":{"ja":"標準以上のなかなか良い点数です。","en":"This score is quite good and is better than what is considered normal."},
	"_RES_PRAISE41":{"ja":"かなり良い点数でしたね。","en":"This is a very good score."},
	"_RES_PRAISE42":{"ja":"このくらいの点数をいつもキープできれば理想的です。","en":"If you can keep getting scores like this, it would be ideal."},
	"_RES_PRAISE43":{"ja":"自信を持てる標準以上の点数ですね。","en":"This score is more than you need to feel confident."},
	"_RES_PRAISE44":{"ja":"同世代と比べても良い成績です。","en":"These are good results even when compared to those of others in your generation."},
	"_RES_PRAISE50":{"ja":"かなり優秀な点数です。","en":"This is an outstanding score."},
	"_RES_PRAISE51":{"ja":"標準より相当高い点数です。","en":"This score is well above what is considered normal."},
	"_RES_PRAISE52":{"ja":"自信を持って良い高得点です。","en":"You should feel confident with a high score like this."},
	"_RES_PRAISE53":{"ja":"同世代と比較するとかなり優れた点数です。","en":"This score is outstanding compared to those of others in your generation."},
	"_RES_PRAISE54":{"ja":"これはとても高い得点です。好調の証ですね。","en":"This is a very high score and proof that you are in good shape."},
	"_RES_PRAISE55":{"ja":"さすがの点数。なかなか冴えていますね。","en":"A score like one would expect of you. You are quite sharp."},
	"_RES_PRAISE60":{"ja":"文句のつけようのない素晴らしい点数です。","en":"There is nothing to complain about with a terrific score like this."},
	"_RES_PRAISE61":{"ja":"若い世代と比べてもかなり優れた点数です。","en":"Even when compared with younger generations, this is an outstanding score."},
	"_RES_PRAISE62":{"ja":"あっぱれな高得点です。自信につながりますね。","en":"This is a splendid score. This should make you feel confident."},
	"_RES_PRAISE63":{"ja":"驚きの高得点です。他の人に自慢できますね。","en":"This is a surprisingly high score, something you could boast about to others."},
	"_RES_PRAISE64":{"ja":"素晴らしい得点でした。完璧ですね。","en":"This is a terrific score. Perfect!"},
	"_RES_PRAISE65":{"ja":"驚くべき高得点でした。センスが光ります。","en":"This is an astounding score. You have a uniquely keen ability for this task."},
	"_RES_PRAISE66":{"ja":"素晴らしい高得点です。若々しく冴えわたっています。","en":"This is a terrific score. You have a youthful, clear mind. "},
	"_RES_PRAISE67":{"ja":"素晴らしい高得点。絶好調ですね。","en":"This is a terrific score. You are in perfect form."},
	"_T_COM_CNT":{"ja":"正解数","en":"The number of correct answers"},
	"_T_C2_QTEXT":{"ja":"これまでに出たカードなら「ある」、違うなら「ない」","en":"If the card has already appeared, touch [Yes], and if not, touch [No]. "},
	"_T_LI_Q":{"ja":"課題のライト","en":"The lights that flashed"},
	"_T_LI_ANS":{"ja":"あなたの回答","en":"The lights you touched"},
	"_T_NS_QTEST":{"ja":"合計が<span class='largenumber'>#</span>になるようにゴールまでの数字をたどりましょう","en":"Trace a path whose numbers add up to a sum of <span class='largenumber'>#</span> at the goal."},
	"_T_NS_GOAL":{"ja":"目標","en":"Target"},
	"_T_NS_SUM":{"ja":"合計","en":"Sum"},
	"_T_99_QTEXT":{"ja":"数字を順にたどり<br>ゴールを目指そう","en":"Connect the numbers<br>in order and<br>aim for the goal."},
	"_T_STP_QTEXT":{"ja":"# の順にタッチ","en":"Touch the blocks in the order #"},
	"_T_STO_QUESTION":{"ja":"問題文","en":"The passage"},
	"_T_STO_QNO":{"ja":"問い・#","en":"Question #"},
	"_T_TRAIL_QTEXT":{"ja":"スタートから、# の順で全てタッチ","en":"Touch all of the circles in the order #."},
	"_T_WTCH_QTEXT":{"ja":"#秒ピッタリで「ストップ」","en":"Press [STOP] exactly at # seconds."},
	"_T_WTCH_DIFFER":{"ja":"誤差：#秒","en":"Error: # seconds"},
	"_T_WTCH_ALLCLEAR":{"ja":"【全クリア!!】","en":"【You've passed all levels!!】"},
	"_T_WTCH_PASS":{"ja":"＜合格＞","en":"<You passed this level>"},
	"_T_WTCH_RETRY":{"ja":"＜再チャレンジ！＞","en":"<Try again!>"},
	"_T_WTCH_FINISH":{"ja":"＜終了＞","en":"<Finish>"},
	"_HTML_DESC_BACK":{"ja":"前のページへ","en":"Previous Page"},
	"_HTML_DESC_NEXT":{"ja":"次のページへ","en":"Next Page"},
	"_HTML_DESC_CONTINUE":{"ja":"説明には続きがあります...","en":"The explanation continues . . ."},
	"_HTML_DESC_PRESSCLOSE":{"ja":"終了するには下部の「説明を閉じる」を押します","en":"To end the explanation, press [Close Explanation]."},
	"_HTML_DESC_CLOSE":{"ja":"説明を閉じる","en":"Close Explanation"},
	"_HTML_COM_ABORT":{"ja":"中断する","en":"Quit"},
	"_HTML_COM_START":{"ja":"開始","en":"Start"},
	"_HTML_COM_START_E":{"ja":"スタート","en":"Start"},
	"_HTML_COM_BT_ABORT":{"ja":"× 中断","en":"Quit"},
	"_HTML_COM_BT_PASS":{"ja":"パス 》","en":"Skip"},
	"_HTML_COM_BT_RETRY":{"ja":"やりなおす","en":"Start Over"},
	"_HTML_COM_BT_OK":{"ja":"ＯＫ","en":"OK"},
	"_HTML_COM_SCORE":{"ja":"得点","en":"Score"},
	"_HTML_COM_INDEX":{"ja":"指数","en":"Score index"},
	"_HTML_OP_DETAIL":{"ja":"詳しい説明...","en":"Detailed Explanation ..."},
	"_HTML_RES_SCIDX":{"ja":"得点／指数","en":"Score/Score index"},
	"_HTML_RES_AWARD":{"ja":"判定","en":"Evaluation"},
	"_HTML_RES_AVE":{"ja":"最近の平均","en":"Your recent average"},
	"_HTML_RES_RETRY":{"ja":"もう一度<br>トライ","en":"Try <br>Again"},
	"_HTML_RES_NEXT":{"ja":"次へ","en":"Next"},
	"_HTML_C2_QTEXT":{"ja":"最初のカードを覚えたら、「スタート」にタッチ","en":"Once you have memorized the first card, touch [Start]."},
	"_HTML_C2_BT_YES":{"ja":"〇<br>ある","en":"〇<br>Yes"},
	"_HTML_C2_BT_NO":{"ja":"×<br>ない","en":"×<br>No"},
	"_HTML_LI_STTEXT":{"ja":"開始時のライトの個数を選んでください","en":"Choose the number of flashes that will occur in the first round."},
	"_HTML_LI_CNT2":{"ja":"2個","en":"2 Flashes"},
	"_HTML_LI_CNT5":{"ja":"5個","en":"5 Flashes"},
	"_HTML_LI_QTEXT1":{"ja":"光る順番を<br>おぼえましょう","en":"Remember the order <br>in which the lights flash."},
	"_HTML_LI_QTEXT2":{"ja":"光った順に<br>ライトにタッチ","en":"Touch the lights <br> in the order <br> in which they flashed."},
	"_HTML_NS_BADMSG":{"ja":"合計が目標の数と合いません","en":"The sum does not match the target sum."},
	"_HTML_SG_BONUS":{"ja":"ボーナス","en":"Bonus"},
	"_HTML_SG_TOTAL":{"ja":"合計","en":"Sum"},
	"_HTML_SG_MAXCHAIN":{"ja":"最多連鎖","en":"Maximum combination"},
	"_HTML_STO_QTEXT":{"ja":"文章を読み<br>内容を覚えましょう","en":"Read the passage<br> and remember the content."},
	"_HTML_STO_SKIP":{"ja":"スキップ","en":"Skip"},
	"_HTML_TRAIL_BACK":{"ja":"ひとつ戻る","en":"Go Back One"},
	"_HTML_TW_SELCTED":{"ja":"決定","en":"Enter"},
	"_HTML_COL_BT_MATCH":{"ja":"○","en":"〇"},
	"_HTML_COL_BT_MISMATCH":{"ja":"×","en":"×"},
	"_HTML_COL_RELISTEN":{"ja":"もう一度聴く","en":"Listen Again"},
	"_RES_TIME":{"ja":"取組時間","en":"Time"},
	"_T_KEN_D-2":{"ja":"おととい","en":"the day before yesterday"},
	"_T_KEN_D-1":{"ja":"昨日","en":"yesterday"},
	"_T_KEN_D0":{"ja":"今日","en":"today"},
	"_T_KEN_D1":{"ja":"明日","en":"tomorrow"},
	"_T_KEN_D2":{"ja":"あさって","en":"the day after tomorrow"},
	"_T_KEN_SUN":{"ja":"日曜日","en":"SUN"},
	"_T_KEN_MON":{"ja":"月曜日","en":"MON"},
	"_T_KEN_TUE":{"ja":"火曜日","en":"TUE"},
	"_T_KEN_WED":{"ja":"水曜日","en":"WED"},
	"_T_KEN_THU":{"ja":"木曜日","en":"THU"},
	"_T_KEN_FRI":{"ja":"金曜日","en":"FRI"},
	"_T_KEN_SAT":{"ja":"土曜日","en":"SAT"},
	"_T_KEN_MON1":{"ja":"1月","en":"Jan."},
	"_T_KEN_MON2":{"ja":"2月","en":"Feb."},
	"_T_KEN_MON3":{"ja":"3月","en":"Mar."},
	"_T_KEN_MON4":{"ja":"4月","en":"Apr."},
	"_T_KEN_MON5":{"ja":"5月","en":"May"},
	"_T_KEN_MON6":{"ja":"6月","en":"Jun."},
	"_T_KEN_MON7":{"ja":"7月","en":"Jul."},
	"_T_KEN_MON8":{"ja":"8月","en":"Aug."},
	"_T_KEN_MON9":{"ja":"9月","en":"Sep."},
	"_T_KEN_MON10":{"ja":"10月","en":"Oct."},
	"_T_KEN_MON11":{"ja":"11月","en":"Nov."},
	"_T_KEN_MON12":{"ja":"12月","en":"Dec."},
	"_T_KEN_QTIME":{"ja":"いまの時間は、およそ何時何分ですか？","en":"What time is it right now? Please give the hour and minute. "},
	"_T_KEN_QTIME_S":{"ja":"いまの時間","en":"Current time"},
	"_T_KEN_DT-2":{"ja":"おとといは、何月何日でしたか？","en":"What was the date the day before yesterday?"},
	"_T_KEN_DT-1":{"ja":"昨日は、何月何日でしたか？","en":"What was the date yesterday?"},
	"_T_KEN_DT0":{"ja":"今日は、何月何日ですか？","en":"What is today's date?"},
	"_T_KEN_DT1":{"ja":"明日は、何月何日ですか？","en":"What will the date be tomorrow?"},
	"_T_KEN_DT2":{"ja":"あさっては、何月何日ですか？","en":"What will the date be the day after tomorrow?"},
	"_T_KEN_DOW-2":{"ja":"おとといは、何曜日でしたか？","en":"What day of the week was the day before yesterday?"},
	"_T_KEN_DOW-1":{"ja":"昨日は、何曜日でしたか？","en":"What day of the week was yesterday?"},
	"_T_KEN_DOW0":{"ja":"今日は、何曜日ですか？","en":"What day of the week is today?"},
	"_T_KEN_DOW1":{"ja":"明日は、何曜日ですか？","en":"What day of the week will it be tomorrow?"},
	"_T_KEN_DOW2":{"ja":"あさっては、何曜日ですか？","en":"What day of the week will it be the day after tomorrow?"},
	"_T_KEN_DT-2_S":{"ja":"おとといの日付","en":"date of the day before yesterday"},
	"_T_KEN_DT-1_S":{"ja":"昨日の日付","en":"date of yesterday"},
	"_T_KEN_DT0_S":{"ja":"今日の日付","en":"date of today"},
	"_T_KEN_DT1_S":{"ja":"明日の日付","en":"date of tomorrow"},
	"_T_KEN_DT2_S":{"ja":"あさっての日付","en":"date of the day after tomorrow"},
	"_T_KEN_DOW-2_S":{"ja":"おとといの曜日","en":"day of the day before yesterday"},
	"_T_KEN_DOW-1_S":{"ja":"昨日の曜日","en":"day of yesterday"},
	"_T_KEN_DOW0_S":{"ja":"今日の曜日","en":"day of today"},
	"_T_KEN_DOW1_S":{"ja":"明日の曜日","en":"day of tomorrow"},
	"_T_KEN_DOW2_S":{"ja":"あさっての曜日","en":"day of the day after tomorrow"},
	"_T_KEN_CORRECT_UP":{"ja":"▲ 正解はこれ","en":"correct answer"},
	"_T_KEN_CORRECT_DN":{"ja":"▼ 正解はこれ","en":"correct answer"},
	"_HTML_COM_GOAL":{"ja":"ゴール","en":"Goal"}
};


