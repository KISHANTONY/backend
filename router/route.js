const express = require('express')
const userController = require('../controllers/userController')
const bookController = require("../controllers/bookController")
const jwtMiddleware = require('../middleware/jwtMiddleware')
const multerConfig = require('../middleware/multerMiddleware')

const route = express.Router()
const adminMiddleware = require('../middleware/adminMiddleware')

route.post('/api/register',userController.userRegister)
route.post('/api/login',userController.userLogin)
route.post('/api/google-login',userController.googleLogin)

route.post('/api/addBook',jwtMiddleware,multerConfig.array('UploadedImages',3),bookController.addBook)

route.get('/api/getBooks',jwtMiddleware,bookController.getBooks)
route.get('/api/getHomeBooks',bookController.getHomeBooks) //no jwt(landing page)

route.get('/api/viewBook/:id',jwtMiddleware,bookController.viewBook) 

// admin
route.get('/api/getUsers',adminMiddleware,userController.getUsers)
route.get('/api/getBooks',adminMiddleware,bookController.getBooks)

route.put('/api/makePayment',jwtMiddleware,bookController.buyBook)

module.exports = route