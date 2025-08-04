var nameInput = document.getElementById("nameUser");
var emailInput = document.getElementById("emailUser");
var passwordInput = document.getElementById("passwordUser");
var vaildInput = document.getElementById("reqINp");
var successInput = document.getElementById("success")

var accountsUsers = [];
if(localStorage.getItem("define") !== null){
   accountsUsers = JSON.parse(localStorage.getItem("define")); 
}


document.getElementById("signUp").addEventListener(  "click"  , function(){
    var  account ={
        name : nameInput.value,
        email : emailInput.value,
        password : passwordInput.value
    };
    if(vaildationName() && vaildationEmail() && vaildationPassword()){
        accountsUsers.push(account);
        localStorage.setItem(   "define"   ,  JSON.stringify(accountsUsers) )
        console.log(accountsUsers);
        successInput.classList.remove("d-none");
        vaildInput.classList.add("d-none");
    }else{
      
        vaildInput.classList.remove("d-none");
        successInput.classList.add("d-none");
    }
}   );


function vaildationName(){
    var vaild = new RegExp('^[a-z0-9_-]{3,15}$');
    if(vaild.test(nameInput.value)){
        return true;
    }else{
        return false;
    }
}
function vaildationEmail(){
    var vaild = new RegExp('^[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+$');
    if(vaild.test(emailInput.value)){
        return true;
    }else{
        return false;
    }
}
function vaildationPassword(){
    var vaild = new RegExp('^[0-9a-zA-Z#$%@*!\^]{3,20}$');
    if(vaild.test(passwordInput.value)){
        return true;
    }else{
        return false;
    }
}