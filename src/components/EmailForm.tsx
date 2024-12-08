'use client'

import React, { useState, FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { X } from 'lucide-react'
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const EmailForm: React.FC = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isFormVisible, setIsFormVisible] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const isFormValid = name && email && message
  
  const toggleForm = () => setIsFormVisible(!isFormVisible)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!isFormValid) return
    setIsSubmitting(true)

    const serviceId = 'service_xw9afcj'
    const templateId = 'template_4833rrk'
    const publicKey = 'CByXTZ_n-T9xR5KJ9'

    const templateParams = {
      from_name: name,
      from_email: email,
      to_name: 'Abhiman Panwar',
      message: message,
    }

    try {
      await emailjs.send(serviceId, templateId, templateParams, publicKey)
      toast.success('Email Sent: Your message has been sent successfully!');
      setName('')
      setEmail('')
      setMessage('')
      setIsFormVisible(false)
    } catch (error) {
      console.error('Error sending email:', error)
      toast.error('Error: There was a problem sending your message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }


  return (
    <>
      <Button 
        onClick={toggleForm}
        className="bg-gray-800 hover:bg-gray-700 text-white text-sm py-2 px-6 rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
      >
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
              <Card className="w-full max-w-md bg-gray-900 text-white shadow-xl rounded-xl overflow-hidden">
                <CardHeader className="p-6 bg-gray-800">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Send a Message</h2>
                    <Button
                      onClick={toggleForm}
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-white focus:outline-none"
                    >
                      <X className="h-6 w-6" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-gray-300">Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="bg-gray-800 text-white border-gray-700 focus:border-gray-500 focus:ring-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-300">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="bg-gray-800 text-white border-gray-700 focus:border-gray-500 focus:ring-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-medium text-gray-300">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Your message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        className="bg-gray-800 text-white border-gray-700 focus:border-gray-500 focus:ring-gray-500"
                        rows={4}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gray-600 hover:bg-black-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      disabled={isSubmitting || !isFormValid}
                      onClick={handleSubmit}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <ToastContainer />
    </>
  )
}

export default EmailForm
