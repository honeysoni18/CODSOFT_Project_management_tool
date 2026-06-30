import User from "../models/User.js";

export const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id).select("-password");

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        res.status(200).json({

            success: true,
            user

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

/*
=========================================
Get All Users
GET /api/users
=========================================
*/

export const getUsers = async (req, res) => {

    try {

        const users = await User.find().select("-password");

        res.status(200).json({

            success: true,

            users

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

export const updateProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id);

        if (!user) {

            return res.status(404).json({

                success: false,
                message: "User not found"

            });

        }

        user.name = req.body.name || user.name;
        user.email = req.body.email || user.email;

        await user.save();

        res.status(200).json({

            success: true,
            user

        });

    } catch (error) {

        res.status(500).json({

            success: false,
            message: error.message

        });

    }

};