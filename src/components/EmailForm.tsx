'use client';

import React, { useState, FormEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
 X,
 Mail,
 User,
 MessageSquare,
 CheckCircle,
 AlertCircle,
} from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const EmailForm: React.FC = () => {
 const [name, setName] = useState('');
 const [email, setEmail] = useState('');
 const [message, setMessage] = useState('');
 const [isFormVisible, setIsFormVisible] = useState(false);
 const [isSubmitting, setIsSubmitting] = useState(false);
 const [validationErrors, setValidationErrors] = useState({
  name: '',
  email: '',
  message: '',
 });

 // Validate email with regex
 const validateEmail = (email: string): boolean => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
 };

 // Check if form is valid
 const validateForm = (): boolean => {
  let isValid = true;
  const errors = {
   name: '',
   email: '',
   message: '',
  };

  // Validate name
  if (!name.trim()) {
   errors.name = 'Name is required';
   isValid = false;
  } else if (name.trim().length < 2) {
   errors.name = 'Name must be at least 2 characters';
   isValid = false;
  }

  // Validate email
  if (!email.trim()) {
   errors.email = 'Email is required';
   isValid = false;
  } else if (!validateEmail(email)) {
   errors.email = 'Please enter a valid email address';
   isValid = false;
  }

  // Validate message
  if (!message.trim()) {
   errors.message = 'Message is required';
   isValid = false;
  } else if (message.trim().length < 10) {
   errors.message = 'Message must be at least 10 characters';
   isValid = false;
  }

  setValidationErrors(errors);
  return isValid;
 };

 const isFormValid =
  !validationErrors.name &&
  !validationErrors.email &&
  !validationErrors.message &&
  name &&
  email &&
  message;

 // Handle field validation on blur
 const handleBlur = (field: 'name' | 'email' | 'message') => {
  switch (field) {
   case 'name':
    if (!name.trim()) {
     setValidationErrors((prev) => ({ ...prev, name: 'Name is required' }));
    } else if (name.trim().length < 2) {
     setValidationErrors((prev) => ({
      ...prev,
      name: 'Name must be at least 2 characters',
     }));
    } else {
     setValidationErrors((prev) => ({ ...prev, name: '' }));
    }
    break;
   case 'email':
    if (!email.trim()) {
     setValidationErrors((prev) => ({ ...prev, email: 'Email is required' }));
    } else if (!validateEmail(email)) {
     setValidationErrors((prev) => ({
      ...prev,
      email: 'Please enter a valid email address',
     }));
    } else {
     setValidationErrors((prev) => ({ ...prev, email: '' }));
    }
    break;
   case 'message':
    if (!message.trim()) {
     setValidationErrors((prev) => ({
      ...prev,
      message: 'Message is required',
     }));
    } else if (message.trim().length < 10) {
     setValidationErrors((prev) => ({
      ...prev,
      message: 'Message must be at least 10 characters',
     }));
    } else {
     setValidationErrors((prev) => ({ ...prev, message: '' }));
    }
    break;
  }
 };

 const toggleForm = () => setIsFormVisible(!isFormVisible);

 const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();

  if (!validateForm()) return;

  setIsSubmitting(true);

  const serviceId = 'service_xw9afcj';
  const templateId = 'template_4833rrk';
  const publicKey = 'CByXTZ_n-T9xR5KJ9';

  const templateParams = {
   from_name: name.trim(),
   from_email: email.trim(),
   to_name: 'Abhiman Panwar',
   message: message.trim(),
  };

  try {
   await emailjs.send(serviceId, templateId, templateParams, publicKey);
   toast.success('Email Sent: Your message has been sent successfully!');
   setName('');
   setEmail('');
   setMessage('');
   setIsFormVisible(false);
  } catch (error) {
   console.error('Error sending email:', error);
   toast.error(
    'Error: There was a problem sending your message. Please try again.'
   );
  } finally {
   setIsSubmitting(false);
  }
 };

 // Close form on escape key
 useEffect(() => {
  const handleEsc = (event: KeyboardEvent) => {
   if (event.key === 'Escape' && isFormVisible) {
    toggleForm();
   }
  };

  window.addEventListener('keydown', handleEsc);
  return () => window.removeEventListener('keydown', handleEsc);
 }, [isFormVisible]);

 return (
  <>
   <Button
    onClick={toggleForm}
    className="bg-theme-accent hover:bg-opacity-80 text-theme-primary text-sm py-2 px-6 rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-theme-primary focus:ring-opacity-50 flex items-center gap-2"
   >
    <Mail className="w-4 h-4" />
    Message Me
   </Button>

   <AnimatePresence>
    {isFormVisible && (
     <>
      <motion.div
       initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       exit={{ opacity: 0 }}
       transition={{ duration: 0.3 }}
       className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-40"
       onClick={toggleForm}
      />
      <motion.div
       initial={{ opacity: 0, scale: 0.9 }}
       animate={{ opacity: 1, scale: 1 }}
       exit={{ opacity: 0, scale: 0.9 }}
       transition={{ duration: 0.3 }}
       className="fixed inset-0 flex items-center justify-center z-50 p-4"
      >
       <Card className="w-full max-w-md bg-theme-accent text-theme-primary shadow-xl rounded-xl overflow-hidden">
        <CardHeader className="p-6 border-b border-theme-background border-opacity-20">
         <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold flex items-center gap-2">
           <MessageSquare className="h-5 w-5" />
           Send a Message
          </h2>
          <Button
           onClick={toggleForm}
           variant="ghost"
           size="icon"
           className="text-theme-primary hover:text-theme-secondary focus:outline-none"
          >
           <X className="h-6 w-6" />
          </Button>
         </div>
        </CardHeader>
        <CardContent className="p-6">
         <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
           <Label
            htmlFor="name"
            className="text-sm font-medium flex items-center gap-1"
           >
            <User className="h-4 w-4" />
            Name
           </Label>
           <div className="relative">
            <Input
             id="name"
             type="text"
             placeholder="Your Name"
             value={name}
             onChange={(e) => {
              setName(e.target.value);
              if (validationErrors.name) handleBlur('name');
             }}
             onBlur={() => handleBlur('name')}
             required
             className={`bg-theme-background bg-opacity-20 border-theme-background border-opacity-30 text-theme-primary placeholder:text-theme-primary placeholder:text-opacity-60 
                            focus:border-theme-primary focus:ring-theme-primary pr-8 ${
                             validationErrors.name ? 'border-red-500' : ''
                            }`}
            />
            {name && !validationErrors.name && (
             <CheckCircle className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-green-400" />
            )}
           </div>
           {validationErrors.name && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
             <AlertCircle className="h-3 w-3" />
             {validationErrors.name}
            </p>
           )}
          </div>

          <div className="space-y-2">
           <Label
            htmlFor="email"
            className="text-sm font-medium flex items-center gap-1"
           >
            <Mail className="h-4 w-4" />
            Email
           </Label>
           <div className="relative">
            <Input
             id="email"
             type="email"
             placeholder="your.email@example.com"
             value={email}
             onChange={(e) => {
              setEmail(e.target.value);
              if (validationErrors.email) handleBlur('email');
             }}
             onBlur={() => handleBlur('email')}
             required
             className={`bg-theme-background bg-opacity-20 border-theme-background border-opacity-30 text-theme-primary placeholder:text-theme-primary placeholder:text-opacity-60 
                            focus:border-theme-primary focus:ring-theme-primary pr-8 ${
                             validationErrors.email ? 'border-red-500' : ''
                            }`}
            />
            {email && !validationErrors.email && validateEmail(email) && (
             <CheckCircle className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-green-400" />
            )}
           </div>
           {validationErrors.email && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
             <AlertCircle className="h-3 w-3" />
             {validationErrors.email}
            </p>
           )}
          </div>

          <div className="space-y-2">
           <Label
            htmlFor="message"
            className="text-sm font-medium flex items-center gap-1"
           >
            <MessageSquare className="h-4 w-4" />
            Message
           </Label>
           <Textarea
            id="message"
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => {
             setMessage(e.target.value);
             if (validationErrors.message) handleBlur('message');
            }}
            onBlur={() => handleBlur('message')}
            required
            className={`bg-theme-background bg-opacity-20 border-theme-background border-opacity-30 text-theme-primary placeholder:text-theme-primary placeholder:text-opacity-60 
                          focus:border-theme-primary focus:ring-theme-primary min-h-[120px] ${
                           validationErrors.message ? 'border-red-500' : ''
                          }`}
            rows={4}
           />
           {validationErrors.message && (
            <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
             <AlertCircle className="h-3 w-3" />
             {validationErrors.message}
            </p>
           )}
          </div>

          <Button
           type="submit"
           className="w-full bg-theme-primary hover:bg-theme-primary hover:bg-opacity-90 text-theme-background font-semibold py-2 px-4 rounded-lg 
                        transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
           disabled={isSubmitting || !isFormValid}
           onClick={handleSubmit}
          >
           {isSubmitting ? (
            <>
             <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4 text-theme-background"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
             >
              <circle
               className="opacity-25"
               cx="12"
               cy="12"
               r="10"
               stroke="currentColor"
               strokeWidth="4"
              ></circle>
              <path
               className="opacity-75"
               fill="currentColor"
               d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
             </svg>
             Sending...
            </>
           ) : (
            <>
             <Mail className="h-4 w-4" />
             Send Message
            </>
           )}
          </Button>
         </form>
        </CardContent>
       </Card>
      </motion.div>
     </>
    )}
   </AnimatePresence>
   <ToastContainer position="bottom-right" theme="dark" />
  </>
 );
};

export default EmailForm;
