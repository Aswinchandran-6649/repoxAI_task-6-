const mongoose = require('mongoose')

mongoose.connect(process.env.connection_string).then(res=>{
    console.log('data base connected succesfully');
    
}).catch(err=>{

    console.log(err);
    
})
