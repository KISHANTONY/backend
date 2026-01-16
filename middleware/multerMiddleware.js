const multer = require('multer')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, './uploads')
    },
    filename: function (req, file, cb) {
    //   const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
      cb(null, `IMG-${file.originalname}`)
    }
  })

  function fileFilter (req, file, cb) {

    // The function should call `cb` with a boolean
    // to indicate if the file should be accepted
  

  
    if(file.mimetype=='image/png' || file.mimetype=='image/jpg' || file.mimetype=='image/jpeg'){
        cb(null, true)
    }else{
        cb(null, false)
    // You can always pass an error if something goes wrong:
    cb(new Error(`I don\'t have a clue!`))
    }
   
  
  }

  const multerConfig = multer({
    storage,
    fileFilter
  })

  module.exports = multerConfig