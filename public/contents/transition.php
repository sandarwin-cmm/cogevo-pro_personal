<?php
session_start();
ini_set( 'display_errors', 1 );
mb_internal_encoding("UTF-8");

foreach ($_POST as $key => $val) {
	print("<span style='font-size: 18px;'>・".$key."：".$val."</span><br>");
}


if(isset($_POST) && isset($_POST["trigger"])){
	if($_POST["trigger"] == "retrytask"){
		$_SESSION["key"] = "cogevo_n-".date("YmdHis");
		print("<br>&nbsp;<br>3秒後に移動します...");
		?><script> setTimeout(function(){
			window.location.href = "./task_<?php print($_SESSION["taskcode"]) ?>/task_<?php print($_SESSION["taskcode"]) ?>.html?key=<?php print($_SESSION["key"]); ?>";
		}, 3000); </script><?php
	}elseif($_POST["trigger"] == "abort"){
		?><script> setTimeout(function(){ window.location.href = "./index.html"; }, 500); </script><?php
	}else{
		print("<br>&nbsp;<br>3秒後に移動します...");
		?><script> setTimeout(function(){ window.location.href = "./index.html"; }, 3000); </script><?php
	}
}else{
	print("<br>&nbsp;<br>3秒後に移動します...");
	?><script> setTimeout(function(){ window.location.href = "./index.html"; }, 3000); </script><?php
}

?>

<br>&nbsp;<br>
<a href="./index.html">メニューへ</a>