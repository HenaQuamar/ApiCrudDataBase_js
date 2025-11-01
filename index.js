const express = require("express");
const database = require("./db");

const app = express();
app.use(express.json());

app.get("/getData",(request,responce)=>{
    const selectQuery= "SELECT * FROM studentss";

    database.query(selectQuery,(error,result)=>{
        if(error) throw error;

        responce.status(200).json(result);

    });

}); 

app.post("/postData",(request,responce)=>{
    const insertQuery= "INSERT INTO studentss (name,email)VALUES(?,?)";
    const {name,email}= request.body;

    database.query(insertQuery,[name,email],(error,result)=>{
     if(error) throw error;

     responce.status(200).json("insert data sucessful");
    })

});

app.put("/updateData/:id",(request,responce)=>{
    const id= parseInt(request.params.id);
    const {name,email,}=request.body;
        const sql = "UPDATE studentss SET name=?, email=? WHERE id=?";

    database.query(sql,[name,email,id],(error,result)=>{
        if(error) throw error;

        if(result.affectedRows===0){
            responce.status(404).json("student not found");

        }
        responce.status(200).json({
            "id":id,
            name,
            email
        });
    });
});

app.delete("/deleteData/:id",(request,responce)=>{
     const id= parseInt(request.params.id);
     const query= "DELETE FROM studentss WHERE id=?";

     database.query(query,[id],(error,result)=>{
        if(error) throw error;
        if(result.affectedRows===0){
            responce.status(404).json("student not found");

        }
        responce.json({"message":"delete succesfully","id":id});
     });
})


app.listen(3000, () => {
    console.log("Server running on port 3000");
});
