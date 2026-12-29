import contactModel from "../models/contact.model.js";
import mongoose from "mongoose";
import { body, validationResult } from "express-validator";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
//import NodeCache from node-cache for server side caching
import NodeCache from "node-cache";

const cache =  new NodeCache();

export const validationRegistration = [
    body('first_name').notEmpty().withMessage("User Name is Required")
        .trim().isLength({ min: 5 }).withMessage("User Name Must Have 5 Characters"),
    body('email').isEmail().withMessage("Not a Valid Email")
];

export const getContacts = async (req, res) => {
    const { page = 1, limit = 5 } = req.query;
    const option = {
        page: parseInt(page),
        limit: parseInt(limit)
    }
    const result = await contactModel.paginate({}, option);
    const session = req.session.username;
    res.render('home', {
        totalDocs: result.totalDocs,
        limit: result.limit,
        totalPages: result.totalPages,
        currentPage: result.page,
        counter: result.pagingCounter,
        hasPrevPage: result.hasPrevPage,
        hasNextPage: result.hasNextPage,
        prevPage: result.prevPage,
        nextPage: result.nextPage,
        contacts: result.docs,
        session
    })
    //res.render("home", { contacts, counter: 1, hasPrevPage: false, hasNextPage: false, prevPage: 1, nextPage: 1, totalPages: 1, currentPage: 1 });
}

export const getContact = async (req, res) => {
    //here we are checking if the data is available in server cache or not
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.render('404', { message: "Invalid Id" })
    }
    try {
        const contact = cache.get(req.params.id);
        if(!contact){
            contact = await contactModel.findById(req.params.id).lean();
            if (!contact) return res.render('404', { message: "Contact not found." })
        }
        const session = req.session.username;   
        cache.set(req.params.id,contact, 60 * 60);         
        res.render('show-contact', { contact, session })
    }
    catch {
        res.render('500', { message: error })
    }
}

export const addContactPage = (req, res) => {
    const session = req.session.username;
    res.render('new-contact', { session });
}

export const addContact = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).render('new-contact', { errors: errors.array() });
        await contactModel.create(req.body)
        res.redirect("/")
    } catch (error) {
        res.render('500', { message: error })
    }
}

export const updateContactPage = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.render('404', { message: "Invalid Id" })
    }
    try {
        const contact = await contactModel.findById(req.params.id);
        if (!contact) return res.render('404', { message: "Contact not found." })
        const session = req.session.username;
        res.render('update-contact', { contact, MediaSession })
    }
    catch {
        res.render('500', { message: error })
    }
}

export const updateContact = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.render('404', { message: "Invalid Id" })
    }

    try {
        const contact = await contactModel.findByIdAndUpdate(req.params.id, req.body);
        if (!contact) return res.render('404', { message: "Contact not found." })
        res.redirect('/');
    }
    catch {
        res.render('500', { message: error })
    }
}

export const deleteContact = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.render('404', { message: "Invalid Id" })
    }

    try {

        const contact = await contactModel.findByIdAndDelete(req.params.id);
        if (!contact) return res.render('404', { message: "Contact not found." })
        res.redirect('/');
    } catch {
        res.render('500', { message: error })
    }
}

export const loginPage = (req, res) => {
    res.render('login', { error: 0 });
}

export const login = async (req, res) => {
    const { username, userpassword } = req.body
    const user = await User.findOne({ username })
    if (!user) return res.render('login', { error: 'User not found' })

    const isMatch = await bcrypt.compare(userpassword, user.userpassword)
    if (!isMatch) return res.render('login', { error: 'Invalid Password' })

    req.session.user = username
    res.redirect('/')
}

export const registerPage = (req, res) => {
  res.render('register',{ error: null});
};

export const register = async (req, res) => {
  const {username, userpassword} = req.body
  const hasedPassword = await bcrypt.hash(userpassword, 10)

  // res.send({username, userpassword: hasedPassword })
  await User.create({username, userpassword: hasedPassword})
  res.redirect('/login')
}
