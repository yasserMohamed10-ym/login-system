var emailUser = document.getElementById("emailUser");
var passwordUser = document.getElementById("passwordUser");

var accountInfo = [];

if(localStorage.getItem("define") !== null ){
    accountInfo = JSON.parse(localStorage.getItem("define"));
}

document.getElementById("home").addEventListener(  'click'   , function(){
     if(emailUser.value === "" || passwordUser.value === ""){
        document.getElementById("emptyInput").classList.remove("d-none");
        document.getElementById("accontCheck").classList.add("d-none");
     }else{
        document.getElementById("emptyInput").classList.add("d-none")
         if(vaildationAccont()){
              document.getElementById("accontCheck").classList.add("d-none");
              document.getElementById("home").setAttribute('href'  , 'home.html' )
         }else{
              document.getElementById("accontCheck").classList.remove("d-none");
              document.getElementById("home").setAttribute('href'  , '#' );
         }
     }
      
});



var flag = false;

function check(){
     for(var i=0     ; i<accountInfo.length   ; i++  ){
        if(emailUser.value === accountInfo[i].email && passwordUser.value === accountInfo[i].password){
           flag =  true;
           localStorage.setItem("correct" , JSON.stringify(accountInfo[i]) );
           return flag;
        }else{

            flag = false;
        }
    }
}
function vaildationAccont(){
        check()
        if(flag === true){
            return true;
        }else{
            return false;
        }
 
}
