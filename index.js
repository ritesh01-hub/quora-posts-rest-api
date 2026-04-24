const express = require("express");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");


const app = express();
const port = 8080;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride('_method'));

let posts =[
    {
        id :uuidv4(),
        username:"apnaCollege",
        content:"I love coding."
    },
     {
        id:uuidv4(),
        username:"riteshTiwari",
        content:"Hard work is important to achieve success.",
    },
    {
        id:uuidv4(),
        username:"happyTiwari",
        content:"I got selected for my 1st internship!.",
    },
]




app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts});
});
app.get("/posts/news",(req , res)=>{
    res.render("news.ejs");
});

app.get("/posts/:id", (req, res)=>{
    let {id} = req.params;
    let post = posts.find((p)=>id ===p.id);
    res.render("show.ejs",{post});
});


app.post("/posts",(req , res)=>{
    let {username , content} = req.body;
    let id = uuidv4();
    posts.push({ id,username, content});
    res.redirect("/posts");
});

app.patch("/posts/:id" , (req, res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p)=>id ===p.id);
    post.content = newContent;
    res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id ===p.id);
    res.render("edit.ejs" , {post});
});

app.delete("/posts/:id", (req , res)=>{
    let {id} = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});


app.listen(port, ()=>{
    console.log(`listening to port : ${8080}`);
});