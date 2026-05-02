const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
    content: String,
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'post'
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref: 'user'
    }
})

const commentModel = mongoose.model('comment',commentSchema)

module.exports = commentModel;