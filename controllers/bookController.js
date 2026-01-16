const books =  require('../models/bookModel')
require('dotenv').config();
const stripe = require('stripe')(process.env.paymentKey);
exports.addBook = async(req,res)=>{
    console.log("Inside add Book");
    console.log(req.body);
    const {title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category} = req.body
    console.log(req.files);
    // res.send("Request received...")
    const UploadedImages = []
    req.files.map(item=>UploadedImages.push(item.filename))
    console.log(UploadedImages);

    const userMail = req.payload
    console.log(userMail);
    try{
        const existingBook =await books.findOne({title,userMail})
        if(existingBook){
            res.status(409).json("Book Already Exists...")
        }else{
            const newBook = await books({title,author,noofpages,imageUrl,price,dprice,abstract,publisher,language,isbn,category,UploadedImages,userMail})
            await newBook.save()
            res.status(200).json("Book added successfully")
        }
    }catch(err){
        res.status(500).json("ERROR"+err)
    }

}

exports.getBooks=async(req,res)=>{
    try{
        const allBooks =await books.find()
        res.status(200).json(allBooks)
    }catch(err){
        res.status(500).json("ERROR"+err)
    }
}
exports.getHomeBooks=async(req,res)=>{
    try{
        const allBooks =await books.find().sort({_id:-1}).limit(4)
        res.status(200).json(allBooks)
    }catch(err){
        res.status(500).json("ERROR"+err)
    }
}

exports.viewBook = async(req,res)=>{
   
        console.log(req.params);
        const {id} = req.params
    try{
        const Book = await books.findOne({_id:id})
        res.status(200).json(Book)
    }catch(err){ 
        res.status(500).json("ERR",err)
    }
}

exports.buyBook=async(req,res)=>{
    console.log("Inside Payment");
    const {bookDetails} = req.body
    const email = req.payload.userMail
    console.log(email);
    try{
        const existingBook = await books.findByIdAndUpdate(bookDetails._id,{
            title: bookDetails.title,
            author: bookDetails.author,
            noofpages: bookDetails.noofpages,
            imageUrl: bookDetails.imageUrl,
            price: bookDetails.price,
            dprice: bookDetails.dprice,
            abstract: bookDetails.abstract,
            publisher: bookDetails.publisher,
            language: bookDetails.language,
            isbn: bookDetails.isbn,
            category: bookDetails.category,
            UploadedImages: bookDetails.UploadedImages,
            status: "Sold",
            userMail: bookDetails.userMail,
            brought:email

        },{new:true})
    
            const line_items = [
                {
                  price_data: {
                    currency: "usd",
                    product_data: {
                      name: bookDetails.title,
                      description: `${bookDetails.author} | ${bookDetails.publisher}`,
                      images: [bookDetails.imageUrl],
                      metadata: {
                        title: bookDetails.title,
                        author: bookDetails.author,
                        noofpages: bookDetails.noofpages,
                        imageUrl: bookDetails.imageUrl,
                        price: bookDetails.price,
                        dprice: bookDetails.dprice,
                        abstract: bookDetails.abstract,
                        publisher: bookDetails.publisher,
                        language: bookDetails.language,
                        isbn: bookDetails.isbn,
                        category: bookDetails.category,
                        UploadedImages: bookDetails.UploadedImages,
                        status: "sold",
                        userMail: bookDetails.userMail,
                        brought: email,
                      },
                    },
                    unit_amount: Math.round(Number(bookDetails.dprice) * 100),
                  },
                  quantity: 1,
                },
              ];
        const session = await stripe.checkout.sessions.create({
            payment_method_types:['card'],
            success_url:'http://localhost:5173/payment-success',
            cancel_url:'http://localhost:5173/payment-error',
            line_items,
            mode: 'payment',
          });
        res.status(200).json({message:"Success",session})
    }catch(err){
        res.status(500).json("Payment Err"+err)
    }
}