const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50,
  },

  lastname: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50,
  },

  email: {
    type: String,
    required: true,
    trim: true,
    match:
      /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i,
    unique: true,
  },

  password: {
    type: String,
    required: true,
    trim: true,
    minlength: 8,
    maxlength: 100,
  },

  rustDeskId: {
    type: String,
    required: true,
    trim: true,
    match: /^\d{2}\s\d{3}\s\d{3}$/i,
  },

  rustDeskPassword: {
    type: String,
    required: true,
    trim: true,
    minlength: 6,
  },

  studentGroupName: {
    type: String,
  },
});

const Student = mongoose.model("Student", studentSchema);
moudule.exports = Student;
