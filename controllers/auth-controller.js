const User = require("../models/user-model");
const bcrypt = require("bcryptjs");

const home = async (req, res) => {
  try {
    res.status(200).json({ msg: "Welcome to our home page" });
  } catch (error) {
    console.log(error);
  }
};


const register = async (req, res) => {
  try {
    
    const { username, email, phone, password } = req.body;
    console.log(req.body);

    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.status(400).json({ msg: "email already exists" });
    }


    const userCreated = await User.create({
       username,
       email,
       phone, 
       password

    });

    res.status(201).json({ 
      msg:userCreated,
      token:await userCreated.generateToken(),
      userID: userCreated._id.toString(),
     });
  } catch (error) {
    res.status(500).json({ message: "Internal serverr error" });
  }
};

const login = async(req,res) => {
try {
  const { email,password } = await  req.body;
  const userExist = await User.findOne({ email });
  console.log(userExist);

  if(!userExist){
    return res.status(400).json({message:"Invalid Credentials"});
  }

  //const user = await bcrypt.compare(password,userExist.password);
  const user =await userExist.comperpassword(password)
  

  
  if(user){
    res.status(200).json({ 
      msg:"Login Successful",
      token:await userExist.generateToken(),
      userID: userExist._id.toString(),
     });
  }else{
    res.status(401).json({message:"Invalid email password"});
  }


} catch (error) {
  console.log(error);
  
  res.status(500).json({ message: "Internal serverr error" },error);
} 

};



module.exports = { home, register,login };