const postModel = require('../models/post.model');
const { post } = require('../routes/post.route');

async function createPost(req, res){
    try {
        const {title, content} = req.body;
        const post = await postModel.create({
            title,
            content,
            author: req.user._id

        })


        res.status(201).json({
            message:'Post created',
            title:post.title,
            content:post.content,
            author:post.author
        })


    } catch (error) {
        res.status(500).json({
            message:'some error occured' , error:error.message
        })
    }
}

async function getPosts(req, res){

    try {
        
        const id = req.params.id
   
    const findPosts = await postModel.findById(id)

    res.status(200).json({
        message:'post found successfully',
        posts: findPosts
    })


         } catch (error) {
        res.status(500).json({
            message:'some error occured', error:error.message,
            
        })
    }
}

async function deleteById(req,res){
    try {
        const id = req.params.id
        const deleteId = await postModel.findByIdAndDelete(id);
        res.status(200).json({
            message: 'post deleted',
            
            
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

async function updatePost(req, res){

        try {
            
        
        const id = req.params.id;

        const postUpdated = await postModel.findByIdAndUpdate(id, req.body, { new: true, runValidators: true })

        res.status(200).json({
            message:'post updated',
            post: updatePost
        })
    }
    
    catch (error) {
            res.status(500).json({
                message:"some error occured" , error: error.message
            })
        }
    }

module.exports = { createPost, getPosts, deleteById, updatePost };