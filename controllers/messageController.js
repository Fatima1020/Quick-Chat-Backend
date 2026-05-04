const route = require('express').Router();
const authMiddleware = require('./../middlewares/authMiddleware');
const Chat = require('./../models/chat');
const Message = require('./../models/message');

route.post('/new-message', authMiddleware, async (req, res) => {
    try {
        // console.log(req.headers)
        console.log(req.body)
        //Store the message in message collection
        const newMessage = new Message(req.body);
        //console.log("new message: " + req.body.text);
        const savedMessage = await newMessage.save();

        //update the lastMessage in chat collection
        //const currentChat = await Chat.findById(req.body.chatId);
        //currentChat.lastMessage = savedMessage._id;
        //await currentChat.save()

        const currentChat = await Chat.findOneAndUpdate({
            _id: req.body.chatId
        }, {
            lastMessage: savedMessage._id,
            $inc: { unreadMessageCount: 1 }
        });

        res.status(201).send({
            message: 'Message sent successfully',
            success: true,
            data: savedMessage
        })
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

route.get('/get-all-messages/:chatId', authMiddleware, async (req, res) => {
    try {
        console.log("yeh all hai :" + req.params.chatId)
        const allMessages = await Message.find({ chatId: req.params.chatId })
            .sort({ createdAt: 1 });
        for (i = 0; i < allMessages.length; i++) {
            allMessages[i].read = true;
            console.log(allMessages)
            const updateAllMessages = await Message.findOneAndUpdate({
                _id: allMessages[i]._id
            }, {
                read: true,
            });
        }


        res.send({
            message: 'Messages fetched successfully',
            success: true,
            data: allMessages
        })
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

module.exports = route;