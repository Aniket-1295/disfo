const bcrypt = require("bcrypt");

const Jwt=require("jsonwebtoken")


class AuthService {
  generatePasswordHash = (plainTextPassword) =>
    bcrypt.hash(plainTextPassword, 10);

  comparePasswordHash = (plainTextPassword, hash) =>
    bcrypt.compare(plainTextPassword, hash);

  generateJwt=(payload)=>{

   return Jwt.sign(payload,process.env.JWT_SECRET_KEY,{expiresIn:"1h"})
  }

  verifyJwt=(token)=>Jwt.verify(token,process.env.JWT_SECRET_KEY);

  
}

module.exports = AuthService;
