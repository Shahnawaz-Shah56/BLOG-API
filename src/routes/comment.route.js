const express = require('express')
const postController = require('../controllers/post.controller')
const authpostedby = require('../middlewares/auth.middleware')
const commentController = require('../controllers/comment.controller')
const 

const route = express.Router()

route.post('/:id/addComment', authpostedby, commentController.postComment)
route.delete('/deleteCommnet/:id', authpostedby, commentController.deleteComment)

module.exports = route