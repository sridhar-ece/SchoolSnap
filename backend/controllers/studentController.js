const Student = require('../models/StudentModel');
const School = require('../models/SchoolModel');
const Package = require('../models/PackageModel');
const Order = require('../models/OrderModel');

exports.getStudents = async (req, res) => {
  const { query } = req.query;
  const filter = {};

  if (query) {
    filter.$or = [
      { name: new RegExp(query, 'i') },
      { qrCode: query },
      { className: new RegExp(query, 'i') },
      { parentName: new RegExp(query, 'i') },
      { email: new RegExp(query, 'i') },
    ];
  }

  const students = await Student.find(filter).populate('school');
  res.json(students);
};

exports.createStudent = async (req, res) => {
  const { name, school, className, parentName, email, phone, packageId, photoDay } = req.body;

  // Check for duplicate registration by email
  const existingStudent = await Student.findOne({ email }).populate('school');
  if (existingStudent) {
    const order = await Order.findOne({ student: existingStudent._id }).populate('package');
    return res.status(200).json({
      message: 'Student already registered',
      existing: true,
      student: existingStudent,
      order,
    });
  }

  let schoolDoc;
  let schoolId = school;
  
  const mongoose = require('mongoose');
  if (mongoose.Types.ObjectId.isValid(school)) {
    schoolDoc = await School.findById(school);
  }
  
  if (!schoolDoc && typeof school === 'string' && school.trim()) {
    const trimmedName = school.trim();
    schoolDoc = await School.findOne({ name: new RegExp('^' + trimmedName + '$', 'i') });
    if (!schoolDoc) {
      schoolDoc = await School.create({
        name: trimmedName,
        address: 'Registered Online',
        email: 'info@schoolsnap.com'
      });
    }
    schoolId = schoolDoc._id;
  }
  
  if (!schoolDoc) {
    return res.status(400).json({ message: 'Invalid school name or ID.' });
  }

  const packageDoc = packageId ? await Package.findById(packageId) : null;

  const qrCode = `SP-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  const student = await Student.create({
    name,
    school: schoolId,
    className,
    parentName,
    email,
    phone,
    packageName: packageDoc ? packageDoc.name : 'Custom',
    packagePrice: packageDoc ? packageDoc.price : 0,
    photoDay,
    paymentStatus: 'paid',
    qrCode,
  });

  const order = await Order.create({
    student: student._id,
    package: packageDoc ? packageDoc._id : null,
    status: 'pending',
    paymentStatus: 'paid',
    total: packageDoc ? packageDoc.price : 0,
    photoDay,
  });

  res.status(201).json({ student, order, existing: false });
};
