import {Router} from 'express';
import contactModel from '../models/contact.model.js';
const router = Router();

import {getContacts,getContact,addContactPage,addContact,validationRegistration,updateContactPage,updateContact,deleteContact } from "../controller/contacts.controller.js"

router.get("/",getContacts)

router.get("/show-contact/:id",getContact)

router.get("/add-contact",addContactPage)

router.post("/add-contact", validationRegistration, addContact)

router.get("/update-contact/:id",updateContactPage)

router.post("/update-contact/:id",updateContact)

router.get("/delete-contact/:id",deleteContact)

export default router;
