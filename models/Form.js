const mongoose = require('mongoose');
const Counter = require('./Counter');

const formSchema = new mongoose.Schema({
  userId: {
    type: String,
    unique: true,
    uppercase: true,
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  lookingFor: {
    type: String,
    required: [true, 'Looking for is required'],
    enum: {
      values: ['Bride (Girl)', 'Groom (Boy)'],
      message: 'Looking for must be either Bride (Girl) or Groom (Boy)'
    }
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required'],
    validate: {
      validator: function(value) {
        return value < new Date();
      },
      message: 'Date of birth must be in the past'
    }
  },
  timeOfBirth: {
    type: String,
    required: false,
    validate: {
      validator: function(v) {
        if (!v) return true;
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
      },
      message: 'Time of birth must be in HH:MM format'
    }
  },
  caste: {
    type: String,
    required: [true, 'Caste is required'],
    trim: true,
    maxlength: [100, 'Caste cannot exceed 100 characters']
  },
  subCaste: {
    type: String,
    required: false,
    trim: true,
    maxlength: [100, 'Sub caste cannot exceed 100 characters']
  },
  birthDay: {
    type: String,
    required: [true, 'Birth day is required'],
    enum: {
      values: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      message: 'Birth day must be a valid day of the week'
    }
  },
  natchathiram: {
    type: String,
    required: [true, 'Natchathiram is required'],
    trim: true,
    maxlength: [100, 'Natchathiram cannot exceed 100 characters']
  },
  lakanam: {
    type: String,
    required: [true, 'Lakanam is required'],
    trim: true,
    maxlength: [100, 'Lakanam cannot exceed 100 characters']
  },
  qualification: {
    type: String,
    required: [true, 'Qualification is required'],
    trim: true,
    maxlength: [200, 'Qualification cannot exceed 200 characters']
  },
  height: {
    type: String,
    required: false,
    trim: true,
    maxlength: [20, 'Height cannot exceed 20 characters']
  },
  fatherName: {
    type: String,
    required: [true, 'Father\'s name is required'],
    trim: true,
    maxlength: [100, 'Father\'s name cannot exceed 100 characters']
  },
  motherName: {
    type: String,
    required: [true, 'Mother\'s name is required'],
    trim: true,
    maxlength: [100, 'Mother\'s name cannot exceed 100 characters']
  },
  siblings: {
    type: String,
    required: false,
    trim: true,
    maxlength: [200, 'Siblings information cannot exceed 200 characters']
  },
  occupation: {
    type: String,
    required: [true, 'Occupation is required'],
    trim: true,
    maxlength: [100, 'Occupation cannot exceed 100 characters']
  },
  salary: {
    type: String,
    required: false,
    trim: true,
    maxlength: [50, 'Salary cannot exceed 50 characters']
  },
  propertyDetails: {
    type: String,
    required: false,
    trim: true,
    maxlength: [500, 'Property details cannot exceed 500 characters']
  },
  houseAddress: {
    type: String,
    required: [true, 'House address is required'],
    trim: true,
    maxlength: [500, 'House address cannot exceed 500 characters']
  },
  expectations: {
    type: String,
    required: false,
    trim: true,
    maxlength: [1000, 'Expectations cannot exceed 1000 characters']
  },
  mobile: {
    type: String,
    required: [true, 'Mobile number is required'],
    validate: {
      validator: function(v) {
        return /^[6-9]\d{9}$/.test(v);
      },
      message: 'Mobile number must be a valid 10-digit Indian number'
    }
  },
  attachments: [{
    filename: {
      type: String,
      required: true
    },
    originalName: {
      type: String,
      required: true
    },
    path: {
      type: String,
      required: true
    },
    mimetype: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      required: true
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  submissionDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Pre-save middleware to generate userId
formSchema.pre('save', async function(next) {
  if (!this.isNew) {
    return next();
  }
  
  try {
    const counter = await Counter.findOneAndUpdate(
      { name: 'formUserId' },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const year = new Date().getFullYear().toString().slice(-2); // Last 2 digits of current year
    const sequence = counter.seq.toString().padStart(4, '0');
  this.userId = `IMPAKPM${sequence}`;
    
    next();
  } catch (error) {
    next(error);
  }
});

// Indexes for better performance
formSchema.index({ userId: 1 });
formSchema.index({ mobile: 1 });
formSchema.index({ submissionDate: -1 });
formSchema.index({ caste: 1 });
formSchema.index({ lookingFor: 1 });

module.exports = mongoose.model('Form', formSchema);