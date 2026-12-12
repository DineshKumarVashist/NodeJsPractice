import contactModel from "../models/contact.model.js";
import mongoose from "mongoose";

export const getContacts = async (req, res) => {
    const contacts = await contactModel.find();
    res.render("home", { contacts, counter: 1, hasPrevPage: false, hasNextPage: false, prevPage: 1, nextPage: 1, totalPages: 1, currentPage: 1 });
}

export const getContact = async (req, res) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        res.render('404', { message: "Invalid Id" })
    }
    try {
        const contact = await contactModel.findById(req.params.id);
        if (!contact) return res.render('404', { message: "Contact not found." })
        res.render('show-contact', { contact })
    }
    catch {
        res.render('500', { message: error })
    }
}

export const addContactPage = (req, res) => {
    res.render('new-contact');
}

export const addContact = async (req, res) => {
    try {
        await Contact.create(req.body)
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
        res.render('update-contact', { contact })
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