const { connect } = require('mongoose')
const commentModel = require('../models/comment.model')

async function postComment(req, res){

    try {
        
    
     const addCommnet = await commentModel.create({
        content,
        post,
        author: req.user._id
     })

     res.status(201).json({
        message:'comment added',
        content:addCommnet.content,
        post: addCommnet.post,
        author: addCommnet.author
     })

     } catch (error) {
        res.status(500).json({
            message:'some error occured', error: error.message
        })
    }
}

async function deleteComment(req, res){

    try {
        
    const id = req.params.id

    const deleteComment = await commentModel.findByIdAndDelete(id)

    res.status(200).json({
        message: 'post deleted'
    })

    } catch (error) {
     res.status(500).json({message:'some error ocured', error: error.message})   
    }
}

module.exports = { postComment, deleteComment }