const users = [
    {
    "name":"Deekshith Kumar",
    "image":"john.png",
    "gender":"Male"
    },
    {
    "name":"Jane",
    "image":"jane.png",
    "gender":"Female"
     }];
var curid=0;
function toggleUser(){
if(curid==0) curid=1;
else curid=0;
const Name=document.getElementById("username");
Name.innerText=users[curid].name;
const Image=document.getElementById("userimage");
Image.src=users[curid].image;
const gen=document.getElementById("usergender");
gen.innerText=users[curid].gender;
}
function randomUser(){
    fetch("http://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        const userGender=document.getElementById("usergender");
        userGender.innerText=data.results[0].gender;
        const userName=document.getElementById("username");
        userName.innerText=data.results[0].name.first+" "+data.results[0].name.last;
        document.getElementById("userimage").src=data.results[0].picture.medium;
    })
}

