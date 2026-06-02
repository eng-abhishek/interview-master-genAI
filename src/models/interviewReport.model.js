const mongoose = require('mongoose');

/**
 *  - job description schema
 *  - resume text
 *  - Self description
 *  
 *  - Technical questions : [{ question: '', intention: '', answer: ''}]
 *  - Behavioral questions : [{ question: '', intention: '', answer: ''}]
 *  - Skill gaps : [{ severity: {
 *                            type: String,
 *                           enum: ['low', 'medium', 'high']
 *                              }
 *                 }]
 *  - Prepration plan : [{}] TAKE object with two key one is topic and other is resources
 *  
 */

const interviewReportSchema = new mongoose.Schema({

})