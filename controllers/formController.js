const Form = require('../models/Form');
const { AppError } = require('../utils/errorHandler');

// @desc    Create new form submission
// @route   POST /api/forms
// @access  Public
const createForm = async (req, res, next) => {
  try {
    const formData = req.body;

    // Check for duplicate submission (optional)
    if (formData.mobile) {
      const existingForm = await Form.findOne({
        mobile: formData.mobile
      });
      
      console.log(`Checking duplicate for mobile: ${formData.mobile}`);
      if (existingForm) {
        console.log('Found existing form:', existingForm._id);
        return next(new AppError('Form already submitted with this mobile number', 409));
      }
    }

    const form = new Form(formData);
    const savedForm = await form.save();

    res.status(201).json({
      success: true,
      message: 'Form submitted successfully',
      data: {
        id: savedForm._id,
          userId: savedForm.userId, 
        submissionDate: savedForm.submissionDate
      }
    });

  } catch (error) {
    next(error);
  }
};

// @desc    Get all form submissions with pagination
// @route   GET /api/forms
// @access  Public
const getForms = async (req, res, next) => {
  try {
    // Build query
    let query = {};
    
    // Optional filtering
    if (req.query.caste) {
      query.caste = new RegExp(req.query.caste, 'i');
    }
    if (req.query.lookingFor) {
      query.lookingFor = req.query.lookingFor;
    }

    const forms = await Form.find(query)
      .sort({ submissionDate: -1 })
      .select('-__v');

    res.status(200).json({
      success: true,
      data: forms
    });

  } catch (error) {
    next(error);
  }
};

// @desc    Get form submission by id
// @route   GET /api/forms/user/:id
// @access  Public
const getFormByUserId = async (req, res, next) => {
  try {
    const form = await Form.findOne({ userId: req.params.id }).select('-__v');
    if (!form) {
      return res.status(404).json({ success: false, message: 'Candidate not found' });
    }
    res.status(200).json({ success: true, data: form });
  } catch (error) {
    next(error);
  }
};



// @desc    Get form statistics
// @route   GET /api/forms/stats/summary
// @access  Public
const getFormStats = async (req, res, next) => {
  try {
    const totalSubmissions = await Form.countDocuments();
    const todaySubmissions = await Form.countDocuments({
      submissionDate: {
        $gte: new Date().setHours(0, 0, 0, 0)
      }
    });

    // Caste-wise count
    const casteStats = await Form.aggregate([
      {
        $group: {
          _id: '$caste',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalSubmissions,
        todaySubmissions,
        topCastes: casteStats
      }
    });

  } catch (error) {
    next(error);
  }
};

// @desc    Upload attachments for a form
// @route   POST /api/forms/:id/attachments
// @access  Public
const uploadAttachments = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find the form by userId
    const form = await Form.findOne({ userId: id });
    if (!form) {
      return res.status(404).json({ 
        success: false, 
        message: 'Profile not found' 
      });
    }

    // Check if files were uploaded
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: 'No files uploaded' 
      });
    }

    // Process uploaded files
    const attachments = req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      path: file.path,
      mimetype: file.mimetype,
      size: file.size,
      uploadedAt: new Date()
    }));

    // Add attachments to the form
    form.attachments.push(...attachments);
    await form.save();

    res.status(200).json({
      success: true,
      message: `${attachments.length} file(s) uploaded successfully`,
      data: {
        userId: form.userId,
        attachments: attachments,
        totalAttachments: form.attachments.length
      }
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createForm,
  getForms,
  getFormByUserId,
  getFormStats,
  uploadAttachments
};