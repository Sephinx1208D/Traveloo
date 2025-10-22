module.exports = (fn) =>{
    return (req,res,next) => { 
        fn(req,res,next).catch(next);
    };
};

//We use this wrapAsync fucntion to implement the error handling without shutting down the server but at the same time tackling the errors.
//In this function we are making a fucntion named fn inside which we are returning another function inside which we are calling the fn fucntion.