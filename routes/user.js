const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const router = express.Router();
const User = require("../models/user");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controller/users.js");
const user = require("../models/user");

//Sign up 

router.route("/signup")
.get(userController.renderSignup)
.post(wrapAsync(userController.postSignup));


//Login in 

router.route("/login")
.get(userController.renderLogin)
.post(saveRedirectUrl,passport.authenticate("local",{failureRedirect: "/login", failureFlash: true}) ,wrapAsync(userController.postLogin));



//Logout

router.get("/logout", userController.logout);

module.exports = router;






//SIGNUP And LOGIN routes without router.route
/*router.get("/signup", userController.renderSignup);
 router.post("/signup", wrapAsync(userController.postSignup));
 router.get("/login", userController.renderLogin);
 router.post("/login",saveRedirectUrl,passport.authenticate("local",{failureRedirect: "/login", failureFlash: true}) ,wrapAsync(userController.postLogin));*/

