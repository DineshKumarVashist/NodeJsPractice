import {Router} from 'express';
import contactModel from '../models/contact.model.js';
const router = Router();

import {getContacts,getContact,addContactPage,addContact,validationRegistration,updateContactPage,updateContact,deleteContact, loginPage, login, registerPage, register } from "../controller/contacts.controller.js"

let checkLogin = (req,res,next) => {
  if(req.session.user){
    next()
  }else{
    res.redirect('login')
  }
}

router.get("/",checkLogin,getContacts)

router.get("/show-contact/:id",getContact)

router.get("/add-contact",addContactPage)

router.post("/add-contact", validationRegistration, addContact)

router.get("/update-contact/:id",updateContactPage)

router.post("/update-contact/:id",updateContact)

router.get("/delete-contact/:id",deleteContact)

router.get("/login",loginPage)

router.post("/login",login)

router.get("/register",registerPage)

router.post("/register",register)

export default router;
