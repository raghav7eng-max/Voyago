if (process.env.NODE_ENV !="production") {
    require('dotenv').config();
}

const mongoose=require("mongoose");
const dbUrl=process.env.ATLASDB_URL;
main()
.then(()=>{
    console.log("Connection Established Successfully")
})
.catch(err => console.log(err));
async function main() {
  await mongoose.connect(dbUrl);
}
const express=require("express");
const app=express();
const port=8080;
const path = require("path");
const methodOverride = require('method-override')
const ejsMate=require("ejs-mate");
const LocalStrategy = require("passport-local");
const User=require("./schema/userSchema")
const session=require("express-session");
const MongoStore = require("connect-mongo").default;
const flash=require("connect-flash");
const Listing=require("./schema/listingSchema");

const passport=require("passport");

const listing=require("./routes/listing");
const review=require("./routes/review");
const signup=require("./routes/signup");
const login=require("./routes/login");
const logout=require("./routes/logout");





app.engine("ejs",ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride('_method'))
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
    store: MongoStore.create({
    mongoUrl: dbUrl,
    touchAfter:24*3600
  }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie:{
    expires:Date.now()+7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true
  }
}))
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.failure = req.flash("error");
    res.locals.currUser=req.user;
    next();
});


passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.get("/", async (req, res, next) => {
  try {
    const featuredListings = await Listing.find({}).limit(4);
    const totalListings = await Listing.countDocuments({});
    res.render("./listings/home.ejs", { featuredListings, totalListings });
  } catch (err) {
    next(err);
  }
});
app.get("/about", (req, res) => {
  res.render("./listings/about.ejs");
});

app.use("/listings/:id/reviews",review);
app.use("/listings",listing);
app.use("/signup",signup);
app.use("/login",login);
app.use("/logout",logout);






app.get("/*splat",(req,res)=>{
    res.render("./listings/DNE.ejs")
})
app.use((err,req,res,next)=>{
    let {status=500,message="Something went wrong"}=err;
    res.status(status).render("./listings/error.ejs",{status,message});
})
app.listen(port,()=>{
    console.log("Server Started Successfully");
})