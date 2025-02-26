  const User = require("../models/user.js");
 
 module.exports.renderSignupForm =  (req ,res )=>{
    res.render("users/signup.ejs");
  };

  const userController = require("../controllers/users.js");

module.exports.signup = async (req, res, next) => {
  try {
    console.log(req.body);  
    const { username, email, password } = req.body;
    if (!email || !password) {
      req.flash("error", "Email and password are required.");
      return res.redirect("/signup");
    }
    const newUser = new User({ email, username });
    const registerUser = await User.register(newUser, password);
    req.flash("success", "Welcome to WanderLust!");
    req.login(registerUser, (err) => {
      if (err) {
        return next(err);
      }
      res.redirect("/listings"); 
    });
  } catch (e) {
    req.flash("error", e.message); 
    res.redirect("/signup");
  }
};

 module.exports.renderLoginForm = (req ,res )=>{
  res.render("users/login.ejs");
};


 module.exports.login  = async (req, res) => {
  req.flash("success", "Welcome back to Wanderlust!");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  delete req.session.redirectUrl;
  res.redirect(redirectUrl);
};

 module.exports.logout = (req , res , nexxt ) => {
  req.logout((err => {
    if(err){
     return  next(err);
    }
    req.flash("success" , "you are logged out now");
    res.redirect("/listings");
  }))
};
 
 
 
 
 


