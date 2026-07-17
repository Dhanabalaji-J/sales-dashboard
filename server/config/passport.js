const GoogleStrategy=require("passport-google-oauth20").Strategy;
const User=require("../models/User");
const jwt=require("jsonwebtoken");

module.exports=(passport)=>{

passport.use(

new GoogleStrategy(

{
clientID:process.env.GOOGLE_CLIENT_ID,
clientSecret:process.env.GOOGLE_CLIENT_SECRET,
callbackURL:
  process.env.GOOGLE_CALLBACK_URL ||
  "https://sales-dashboard-mvpq.onrender.com/api/auth/google/callback",

},

async(accessToken,refreshToken,profile,done)=>{

try{

let user=await User.findOne({
email:profile.emails[0].value
});

if(!user){

user = await User.create({
    name: profile.displayName,
    email: profile.emails[0].value,
    googleId: profile.id,
    provider: "google",
});

}

return done(null,user);

}

catch(err){

done(err,false);

}

}

)

);

passport.serializeUser((user,done)=>{

done(null,user.id);

});

passport.deserializeUser(async(id,done)=>{

const user=await User.findById(id);

done(null,user);

});

};
