let express=express();
let router=express.Router();
let {registerUser,loginUser}=require('../controller/users.controller');


router.post('/register',registerUser);
router.post('/login',loginUser);

module.express=router;
