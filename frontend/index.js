const users=[
    {
        "name":"Durga Prasad",
        "Image":"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdC8wQVZagQsB4cW16I5SNR5a-Ba7YFtVjVe6v5rYIjA&s=10",
        "Gender":"Male"
    },
     {
        "name":"Siri",
        "Image":"https://img.magnific.com/premium-vector/smiling-woman-avatar_937492-6135.jpg?semt=ais_hybrid&w=740&q=80",
        "Gender":"Female"
    }
];


var curid=0;

function toggleUser(){
    if(curid==0) curid=1;
    else curid=0;

    const userName=document.getElementById("user-name");
    userName.innerText="Name: "+users[curid].name;

    const userImage=document.getElementById("user-image");
    userImage.src=users[curid].Image;

    const userGender=document.getElementById("user-gender");
    userGender.innerText="Gender: "+users[curid].Gender;
}


function randomUser() {
    fetch("https://randomuser.me/api")
        .then(function (res) {
            return res.json();
        })
        .then(function (data) {

            const user = data.results[0];

            const userGender = document.getElementById("usergender");
            userGender.innerText = "Gender: " + user.gender;

            const userName = document.getElementById("username");
            userName.innerText = "Name: " + user.name.first + " " + user.name.last;

            const userImage = document.getElementById("userimage");
            userImage.src = user.picture.large;

        })
        .catch(function (error) {
            console.log("Error fetching user:", error);
        });
}
   
