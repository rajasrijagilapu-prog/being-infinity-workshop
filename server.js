var express = require('express');
var app = express();
var port = process.env.PORT || 8000;
app.use(express.static("frontend"));

var users = [
    {
        "id" : 1,
        "name" : "John Doe",
         "gender" : "Male",
         "image" : "john.png"
    },
    {
        "id" : 2,
        "name" : "Jane doe",
        "gender" : "Female",
        "image" : "jane.png"
    }
]

function findIndex(id){
    for(var i = 0; i < users.length; i++){
        if(users[i].id == id){
            return i;
        }
    }
    return -1;
}

app.get("/api/users", function(req, res){
    return res.status(200).json(users);
})

app.get("/api/users/:id", function(req, res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index == -1){
        return res.status(404).json({"message" : "User not found"});
    }
    return res.json(users[index]);
})

app.listen(port, function() {
    console.log("server is running on port: http://localhost:"+port
    );
})