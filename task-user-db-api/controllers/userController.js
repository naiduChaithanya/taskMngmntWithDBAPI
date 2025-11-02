const User = require('../models/user');
const jwt = require('jsonwebtoken');

// generate jwt token
const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: '7d'})
}

// register user
exports.registerUser = async (req, res, next) => {
    try { 
        const {name, email, password} = req.body;

        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists" });

        user = await User.create({ name, email, password });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id)
        });
    }catch (error){
        next(error);
    }
};

// login user
exports.loginUser = async (req,res,next) => {
    try{
        const {email,password} = req.body;

        const user = await User.findOne({email});

        if(user && (await user.matchPassword(password))){
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                token: generateToken(user._id)
            });
        }else{
            res.status(401).json({message:"Invalid email or password"})
        }
    }catch(error){
        next(error)
    };
}