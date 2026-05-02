const express = require('express')
const postController = require('../controllers/post.controller')
const authpostedby = require('../middlewares/auth.middleware')

const route = express.Router()

route.post('/',authpostedby, postController.createPost)
route.get('/:id', postController.getPosts)
route.delete('/:id', postController.deleteById)
route.patch('/:id', postController.updatePost)

module.exports = route