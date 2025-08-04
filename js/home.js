var title = document.querySelector("h1");

var titleName = JSON.parse(localStorage.getItem("correct"));


title.innerHTML="welcome "+ titleName.name;