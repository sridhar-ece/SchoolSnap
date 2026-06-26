const fs = require('fs');
const path = require('path');
const Photo = require('../models/PhotoModel');
const Student = require('../models/StudentModel');
const cloudinary = require('../config/cloudinary');

exports.getPhotos = async (req, res) => {
  const photos = await Photo.find().populate('student uploadedBy');
  res.json(photos);
};

exports.uploadPhoto = async (req, res) => {
  const studentId = req.body.student;
  const student = await Student.findById(studentId);
  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const uploads = await Promise.all(
    req.files.map(async (file) => {
      const result = await cloudinary.uploader.upload(file.path, {
        folder: `school-photography/${student.qrCode}`,
      });

      return Photo.create({
        student: student._id,
        url: result.secure_url,
        publicId: result.public_id,
        uploadedBy: req.user._id,
      });
    })
  );

  req.files.forEach((file) => fs.unlinkSync(path.resolve(file.path)));

  res.status(201).json(uploads);
};
