const router = require('express').Router();
const User = require('./../models/user');
const authMiddleware = require('./../middlewares/authMiddleware');
const message = require('../models/message');
const user = require('./../models/user');
const cloudinary = require('./../cloudinary');

//GET Details of current logged-in user
router.get('/get-logged-user', authMiddleware, async (req, res) => {
    try{
        const userId = req.user.userId;
        const user = await User.findOne({_id: userId});

        res.send({
            message: 'user fetched successfully',
            success: true,
            data: user
        });
    }catch(error){
        res.status(400).send({
            message: error.message,
            success: false
        })
    }
});

router.get('/get-all-users', authMiddleware, async (req, res) => {
    try{
        const userid = req.user.userId;
        const allUsers = await User.find({_id: {$ne: userid}});

        res.send({
            message: 'All users fetched successfully',
            success: true,
            data: allUsers
        });
    }catch(error){
        res.status(400).send({
            message: error.message,
            success: false
        })
    }
});

router.post('/upload-profile-pic', authMiddleware, async (req, res) => {
    try{
        const image = req.body.image;

        // console.log(image)

        // console.log('---------------')

        // console.log(req.user.userId)

        //UPLOAD THE IMAGE TO CLOUDINARY
        const uploadedImage = await cloudinary.uploader.upload(image, {
            folder: 'quick-chat'
        });

        //UPDATE THE USER MODEL & SET THE PROFILE PIC PROPERTY
        const user = await User.findByIdAndUpdate(
            {_id: req.user.userId},
            { profilePic:uploadedImage.secure_url },
            { new: true}
        );

        res.send({
            message: 'Profile picture uploaded successfully',
            success: true,
            data: user
    })
    }catch(error){
        res.send({
            message: error.message,
            success: false
        })
    }
})

module.exports = router;