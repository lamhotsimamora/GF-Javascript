

_onClick("btn_load_doc",function(){
	_loadDoc("./server/page.html",_responseTo("display_document"));
});


var my_name = "Lorem Ipsum !";
_onClick("btn_get",function(){
	_requestGET("./server/profile.php?name="+my_name+"",_responseTo("display_get"));
});
_onClick("btn_post",function(){
	_requestPOST("./server/profile.php","name="+my_name,_responseTo("display_post"));
});

_onClick("btn_put",function(){
	_requestPUT("./server/profile.php",_responseTo("display_put"));
});