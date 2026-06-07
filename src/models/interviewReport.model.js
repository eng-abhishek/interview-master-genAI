const mongoose = require('mongoose');

/**
 *  - job description schema : String
 *  - resume text : String
 *  - Self description : String
 *  
 *  - Match Score: Number
 *  
 *  
 *  - Technical questions : [{ question: '', intention: '', answer: ''}]
 *  - Behavioral questions : [{ question: '', intention: '', answer: ''}]
 * 
 *  - Skill gaps : [{         
*                            skill:"",
*                            severity: {
*                            type: String,
*                            enum: ['low', 'medium', 'high']
*                              }
 *                 }]
 * 
 *  - Prepration plan : [{
 *                      day:Number,
 *                      focuse: String,
 *                      task: [String]
 *                      }] 
 *   
 *   TAKE object with two key one is topic and other is resources
 *  
 */

const interviewReportSchema = new mongoose.Schema({
      jobDescription:{
        
      }
})