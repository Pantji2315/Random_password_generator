const passwordbox= document.getElementById("password");
const length=12;
const uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase="abcdefghijklmnopqrstuvwxyz";
const num="0123456789";
const symbols="@#!$%^&*()}{|\/?><,.+";
const allchars= uppercase + lowercase + num + symbols;
function createpassword(){
    let password="";
    password +=uppercase[Math.floor(Math.random()* uppercase.length)];
    password +=lowercase[Math.floor(Math.random()* lowercase.length)];
    password +=num[Math.floor(Math.random()* num.length)];
    password +=symbols[Math.floor(Math.random()* symbols.length)];

    while(length>password.length){
        password +=allchars[Math.floor(Math.random()* allchars.length)];
    }
    passwordbox.value=password;
}

