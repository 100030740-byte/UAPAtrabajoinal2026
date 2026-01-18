//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=360; timeIni=360; timeBon=0;
var successes=0; successesMax=5; attempts=0; attemptsMax=1;
var score=0; scoreMax=5; scoreInc=1; scoreDec=1
var typeGame=0;
var tiTime=true;
var tiTimeType=0;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=false;
var tiAttempts=false;
var tiScore=false;
var startTime;
var colorBack="#FFFDFD"; colorButton="#91962F"; colorText="#000000"; colorSele="#FF8000";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fResp="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk="Felicidades"; messageTime=""; messageError="Intentali de nuevo."; messageErrorG="Intentali de nuevo."; messageAttempts=""; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="aW5kZXg="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var tags=["¿Qué condición favorece una buena integración de las TIC en el proceso educativo?","¿Qué acción refleja el desarrollo de la competencia digital docente?","¿Qué es una herramienta de autor en e‑Learning?","¿Qué elemento es esencial en la estructura de un curso virtual?","¿Cuál es una ventaja de usar plataformas como Moodle ?"];
var answers1=["MVBsYW5pZmljYXIgbGFzIGFjdGl2aWRhZGVzIGNvbnNpZGVyYW5kbyBlbCBhcG95byBwZWRhZ8OzZ2ljbyBkZSBsYXMgaGVycmFtaWVudGFzIGRpZ2l0YWxlcy4=","MFVzYXIgdGVjbm9sb2fDrWEgc29sbyBwYXJhIGxsYW1hciBsYSBhdGVuY2nDs24u"];
var answers2=["MVNlbGVjY2lvbmFyIHJlY3Vyc29zIGRpZ2l0YWxlcyBhZGVjdWFkb3MgYSBsYXMgbmVjZXNpZGFkZXMgZGVsIGdydXBvLg==","MFV0aWxpemFyIGN1YWxxdWllciByZWN1cnNvIGRpc3BvbmlibGUgc2luIHJldmlzYXJsby4="];
var answers3=["MVVuIHByb2dyYW1hIHF1ZSBwZXJtaXRlIGNyZWFyIG1hdGVyaWFsZXMgZWR1Y2F0aXZvcyBjb21vIE9WQXMgbyBhY3RpdmlkYWRlcyBpbnRlcmFjdGl2YXMu","MFVuIGJ1c2NhZG9yIGRlIEludGVybmV0Lg=="];
var answers4=["MVVuaWRhZGVzIGNvbiBvYmpldGl2b3MgY2xhcm9zIHkgYWN0aXZpZGFkZXMgY29oZXJlbnRlcy4=","MFNvbG8gdW4gbGlzdGFkbyBkZSBlbmxhY2Vz"];
var answers5=["MVBlcm1pdGVuIGdlc3Rpb25hciBhY3RpdmlkYWRlcywgcmVjdXJzb3MgeSBldmFsdWFjaW9uZXMgZW4gdW4gc29sbyBlc3BhY2lvLg==","MENoYXRzIGFiaWVydG9zIHNpbiBwcm9ww7NzaXRvIGFjYWTDqW1pY28u"];
var ans=[answers1,answers2,answers3,answers4,answers5];
var err=["Intentalo de nuevo","Intentalo de nuevo","Intentalo de nuevo","Intentalo de nuevo","Intentalo de nuevo"];
var ima=["","","","",""];
var mp4=["","","","",""];
var ogv=["","","","",""];
var alt=["","","","",""];
var info=["","","","",""];
var indexTag=0; actualAnswers=[]; dirMedia="index_resources/media/";
var tiRandOrder=true;
var iT=0;var r_order=[];
