const express = require('express');
const router = express.Router();
const {getHomepage}=require('../controller/homeController')

router.get('/', (req, res) => {
    res.render('sample')
});
router.get('/abc',(req,res)=>{
    res.send('Hello World')
});

router.get('/1',getHomepage);

module.exports = router;