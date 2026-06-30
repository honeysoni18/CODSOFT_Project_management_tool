import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

export const registerUser=async(req,res)=>{

    try{

        const{name,email,password}=req.body;

        const userExists=await User.findOne({email});

        if(userExists){

            return res.status(400).json({

                success:false,

                message:"User Already Exists"

            })

        }

        const user=await User.create({

            name,
            email,
            password

        })

        res.status(201).json({

            success:true,

            token:generateToken(user._id),

            user

        })

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        })

    }

}

export const loginUser=async(req,res)=>{

    try{

        const{email,password}=req.body;

        const user=await User.findOne({email});

        if(user && await user.matchPassword(password)){

            res.json({

                success:true,

                token:generateToken(user._id),

                user

            })

        }

        else{

            res.status(401).json({

                success:false,

                message:"Invalid Credentials"

            })

        }

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        })

    }

}