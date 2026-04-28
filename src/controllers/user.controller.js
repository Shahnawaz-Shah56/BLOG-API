const userModel = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function registerUser(req, res){

    try {
        
    const { username, email, password } = req.body;

    const doesUserExists = await userModel.findOne({
        $or:[{username},{email}]
    }) ;

    if(doesUserExists){
       return res.status(401).json({
            message: "user already exists try with different credentials"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({_id: user._id, username:user.username },process.env.JWT_SECRET_KEY);

    res.cookie('token', token)

    res.status(201).json({
        message:'User successfully created',
        user:{
            _id: user._id,
            username: user.username,
            email:user.email,


        }
    })


    } catch (error) {
        res.status(500).json({
            message: 'Some error occured', error: error.message
        })
    }
}
async function loginUser(req, res){
    try {
        
    const { username, email, password } = req.body;

        const isUserValid = await userModel.findOne({
            $or:[{username}, {email}]
        });

        if(!isUserValid){
          return  res.status(403).json({
            message:'Unauthorized as user already exists'
            })
        }

        const verifiedPassword =  bcrypt.compare(password, isUserValid.password)

        if(!verifiedPassword){
            return res.status(401).json({
                message: 'wrong credentials'
            })
        }

        const token = jwt.sign( {_id:isUserValid._id, username: isUserValid.username},process.env.JWT_SECRET_KEY )
        
        res.cookie('token',token)

        res.status(201).json({
            message: 'User loggedin successfully',
            _id: isUserValid._id,
            username: isUserValid.username,
            email: isUserValid.email,

        })



    } catch (error) {
        res.status(500).json({
            message:'Some error occured', error: error.message
        })
    }
}

module.exports = { registerUser , loginUser }