
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));
app.use(express.json());

const users = [
    {
        id: 1,
        name: "Deekshith Kumar",
        image: "john.png",
        gender: "Male"
    },
    {
        id: 2,
        name: "Jane",
        image: "jane.png",
        gender: "Female"
    }
];

var id = 3;


app.get("/api/users", function(req, res) {
    if (users.length == 0) {
        return res.status(200).json({
            Message: "Users Not Found"
        });
    }

    return res.status(200).json(users);
});


app.post("/api/users", function(req, res) {

    

    if (!req.body.name) {
        return res.status(400).json({
            Message: "Name required"
        });
    }
    else if (!req.body.gender) {
        return res.status(400).json({
            Message: "Gender required"
        });
    }
    else if (!req.body.image) {
        return res.status(400).json({
            Message: "Image required"
        });
    }

    const newUser = {
        id: id++,
        name: req.body.name,
        gender: req.body.gender,
        image: req.body.image
    };

    users.push(newUser);

    return res.status(201).json({
        Message: "User created successfully",
        newUser
    });
});


function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id == id) {
            return i;
        }
    }

    return -1;
}


app.get("/api/users/:id", function(req, res) {

    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            Message: "User Not Found"
        });
    }

    return res.status(200).json(users[index]);
});

app.patch("/api/users/:id",function(req,res){
    var id =Number(req.params.id);
    var index = findIndex(id);
    if(index== -1){
        return res.status(404).json({"Message":"User Not Found"});
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
     if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    return  res.status(200).json({"message":"User Updated Sucessfully",
        "Updated User":users[index]
    })
    
});

app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1) return res.status(404).json({"Message":"User Not Found"});

    const delUser=users[index];
     users.splice(index,1);
     return res.status(200).json({"Message":"User Deleted Succesfully",
        "Deleted User":delUser
     })


});

app.listen(port, function() {
    console.log("Server is running on port: http://localhost:" + port);
});

console.log("I am in server.js");
console.log("I am earth");
