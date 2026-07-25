
  // Enabled console log Garuda Javascript
  run_console = true;	

  var now_page = _getStorage("page");
  const documentationPage = [
     'home','part1','part2','part3',
     'part4','part5','part6','part7',
     'part8','part9','part10','part11',
     'part12','part13',"Get-Start","All-Function"
  ]

  // Documentation parts, in the same order as documentationPage[1..13].
  const documentationPart = [
     { file: "part-one"     , trigger: ["part_one","part_one_one"] },
     { file: "part-two"     , trigger: ["part_two"]                },
     { file: "part-three"   , trigger: ["part_three"]              },
     { file: "part-four"    , trigger: ["part_four"]               },
     { file: "part-five"    , trigger: ["part_five"]               },
     { file: "part-six"     , trigger: ["part_six"]                },
     { file: "part-seven"   , trigger: ["part_seven"]              },
     { file: "part-eight"   , trigger: ["part_eight"]              },
     { file: "part-nine"    , trigger: ["part_nine"]               },
     { file: "part-ten"     , trigger: ["part_ten"]                },
     { file: "part-eleven"  , trigger: ["part_eleven"]             },
     { file: "part-twelve"  , trigger: ["part_twelve"]             },
     { file: "part-thirteen", trigger: ["part_thirteen"]           }
  ]

   _saveStorage("page",documentationPage[0]);
  
  _loadDoc("./component/intro.gf","display_intro");

  const display ="display_load";
  const script = "my_script";

  function loadPage(u)
  {
       _loadDoc(u,function(r){
             if (r == false)
             {  
                alert("Upzz Something is Wrong ! Can't connect to server !");
                return;
             }
             _printTo("display_load",r);
        });
  }

  // Load the documentation part stored at documentationPage[i].
  function loadPart(i)
  {
       const part = documentationPart[i - 1];

       _loadDoc("./code/"+part.file+".html",function(res){
             if (res)
             {
                 _printTo(display,res);
                 _loadDoc("./code/"+part.file+".js",script,_ajaxSetup.header,"script"); 
                 _saveStorage("page",documentationPage[i]);
                 now_page = _getStorage("page"); 
             }
        });
  }

  documentationPart.forEach(function(part,index){
       _bindClick(part.trigger,function(){
            loadPart(index + 1);
       });
  });

   _onClick("btn_get_start",function(){
        getStart();
  });

  _onClick("btn_all_function",function(){
        allFunction();
  });

  function getStart()
  {
       loadPage("Getting-Started.html");
        _saveStorage("page",documentationPage[14]);
  }

  function allFunction()
  {
        loadPage("index-index.html");
         _saveStorage("page",documentationPage[15]);
  }

  function message(a,b)
  {
    return '<article class="message is-success"><div class="message-body"> <p>'+a+'</p>  '+b+' </div> </article>';
  }

  // Insert browses to the next part, and back to the first one after the last.
  _keyCustom(function(){
       const current = documentationPage.indexOf(now_page);

       if (current < 0 || current > documentationPart.length)
       {
            return;
       }

       loadPart((current < documentationPart.length) ? current + 1 : 1);
  },_keyCode.insert);

    
_keyCustom(function(){
    _refresh("./");
},_keyCode.home);

_keyCustom(function(){
    getStart();
},_keyCode.f2);

_keyCustom(function(){
    allFunction();
},_keyCode.f4);
