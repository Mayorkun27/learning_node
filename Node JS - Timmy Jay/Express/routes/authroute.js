import express from 'express';
import {registerClient, loginClient} from '../controller/authcontroller.js';
import { isAdmin, signinController } from '../middlewares/signincontroller.js';
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({extended: false}));

router.post('/register', registerClient);

router.post('/login', loginClient);

router.post('/test', signinController, isAdmin)

export default router;