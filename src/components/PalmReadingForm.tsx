'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle, Upload } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  dob: string;
  time: string;
  place: string;
  gender: 'male' | 'female';
  palmPhoto: File | null;
  location?: string;
}

interface FormErrors {
  [key: string]: string;
}

interface PalmReadingFormProps {
  location?: string;
}

export function PalmReadingForm({ location = 'siliguri' }: PalmReadingFormProps = {}) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    dob: '',
    time: '',
    place: '',
    gender: 'male',
    palmPhoto: null,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number (10-15 digits)';
    }

    if (!formData.dob) {
      newErrors.dob = 'Date of Birth is required';
    }

    if (!formData.time) {
      newErrors.time = 'Time of Birth is required';
    }

    if (!formData.place.trim()) {
      newErrors.place = 'Place of Birth is required';
    }

    if (!formData.palmPhoto) {
      newErrors.palmPhoto = 'Palm photo is required';
    } else {
      const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!validTypes.includes(formData.palmPhoto.type)) {
        newErrors.palmPhoto = 'Please upload a valid image (JPG, PNG, or WebP)';
      }
      if (formData.palmPhoto.size > 5 * 1024 * 1024) {
        newErrors.palmPhoto = 'Image size must be less than 5MB';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        palmPhoto: file,
      }));

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);

      if (errors.palmPhoto) {
        setErrors((prev) => ({
          ...prev,
          palmPhoto: '',
        }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // 1. Upload palm photo to VPS
      let palmPhotoUrl = '';
      if (formData.palmPhoto) {
        const photoForm = new FormData();
        photoForm.append('file', formData.palmPhoto);
        const uploadRes = await fetch('https://api.aiscalex.in/api/upload', {
          method: 'POST',
          body: photoForm,
        });
        if (!uploadRes.ok) {
          throw new Error('Failed to upload palm photo');
        }
        const uploadJson = await uploadRes.json();
        palmPhotoUrl = uploadJson.url;
      }

      // 2. Send booking data (with palmPhotoPath as URL) to API
      const bookingData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        dob: formData.dob,
        time: formData.time,
        place: formData.place,
        gender: formData.gender,
        location,
        palmPhotoPath: palmPhotoUrl,
      };

      const response = await fetch('/api/booking-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        dob: '',
        time: '',
        place: '',
        gender: 'male',
        palmPhoto: null,
      });
      setPhotoPreview(null);

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      setErrors({
        submit: 'Failed to submit form. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handInstruction = formData.gender === 'male' 
    ? 'Please upload a photo of your RIGHT HAND' 
    : 'Please upload a photo of your LEFT HAND';

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-8 bg-white/90 dark:bg-gray-900/90 rounded-2xl shadow-2xl border border-indigo-100 dark:border-gray-800 backdrop-blur animate-form-fade-in">
      {/* Success Message */}
      {submitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3 animate-bounce-in">
          <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-green-800">Success!</h3>
            <p className="text-green-700 text-sm">
              Your booking request has been submitted successfully. We'll contact you soon to confirm your appointment!
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounceIn {
          0% { opacity: 0; transform: scale(0.9) translateY(40px); }
          60% { opacity: 1; transform: scale(1.05) translateY(-8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-bounce-in {
          animation: bounceIn 0.6s cubic-bezier(.4,2,.3,1) both;
        }
        @keyframes formFadeIn {
          0% { opacity: 0; transform: translateY(40px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-form-fade-in {
          animation: formFadeIn 0.9s cubic-bezier(.4,2,.3,1) both;
        }
        .input-animate:focus {
          box-shadow: 0 0 0 3px #6366f1cc, 0 1px 3px 0 #0001;
          transform: scale(1.025);
          transition: box-shadow 0.2s, transform 0.2s;
          z-index: 2;
        }
        .button-animate {
          transition: transform 0.18s cubic-bezier(.4,2,.3,1), box-shadow 0.18s cubic-bezier(.4,2,.3,1);
        }
        .button-animate:hover {
          transform: translateY(-2px) scale(1.04) rotate(-1deg);
          box-shadow: 0 8px 24px 0 #6366f155;
        }
        .button-animate:active {
          transform: scale(0.98) rotate(0deg);
        }
        .heading-animate {
          animation: bounceIn 0.7s cubic-bezier(.4,2,.3,1) both;
        }
      `}</style>

      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold text-indigo-700 dark:text-indigo-300 mb-2 flex items-center justify-center gap-2 heading-animate">
          <span>📝</span> Booking Form
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-base">
          Please fill in all the required information below.<br />
          <span className="font-medium text-indigo-800 dark:text-indigo-200">Your details are safe and confidential.</span>
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
            <span className="inline-block text-indigo-400"><svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'><path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 11c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm0 2c-2.21 0-4 1.79-4 4v1h8v-1c0-2.21-1.79-4-4-4z' /></svg></span>
            Full Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your full name"
            className={`w-full px-5 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white dark:border-gray-700 bg-indigo-50/40 dark:bg-opacity-70 text-base shadow-sm transition-all input-animate ${
              errors.name ? 'border-red-500' : 'border-indigo-200 dark:border-gray-700'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.name}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="Enter your email address"
            className={`w-full px-5 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white dark:border-gray-700 bg-indigo-50/40 dark:bg-opacity-70 text-base shadow-sm transition-all input-animate ${
              errors.email ? 'border-red-500' : 'border-indigo-200 dark:border-gray-700'
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="Enter your phone number"
            className={`w-full px-5 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white dark:border-gray-700 bg-indigo-50/40 dark:bg-opacity-70 text-base shadow-sm transition-all input-animate ${
              errors.phone ? 'border-red-500' : 'border-indigo-200 dark:border-gray-700'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.phone}
            </p>
          )}
        </div>

        {/* Date of Birth */}
        <div>
          <label htmlFor="dob" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
            Date of Birth *
          </label>
          <input
            type="date"
            id="dob"
            name="dob"
            value={formData.dob}
            onChange={handleInputChange}
            onClick={(e) => (e.currentTarget as HTMLInputElement).showPicker?.()}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white dark:border-gray-700 cursor-pointer ${
              errors.dob ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.dob && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.dob}
            </p>
          )}
        </div>

        {/* Time of Birth */}
        <div>
          <label htmlFor="time" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
            Time of Birth *
          </label>
          <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleInputChange}
            onClick={(e) => (e.currentTarget as HTMLInputElement).showPicker?.()}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white dark:border-gray-700 cursor-pointer ${
              errors.time ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.time && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.time}
            </p>
          )}
        </div>

        {/* Place of Birth */}
        <div>
          <label htmlFor="place" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
            Place of Birth *
          </label>
          <input
            type="text"
            id="place"
            name="place"
            value={formData.place}
            onChange={handleInputChange}
            placeholder="Enter your place of birth (city, country)"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-white dark:border-gray-700 ${
              errors.place ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.place && (
            <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.place}
            </p>
          )}
        </div>

        {/* Gender Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3">
            Gender *
          </label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === 'male'}
                onChange={handleInputChange}
                className="w-4 h-4 text-indigo-600"
              />
              <span className="text-gray-700 dark:text-gray-300">Male (Right Hand)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === 'female'}
                onChange={handleInputChange}
                className="w-4 h-4 text-indigo-600"
              />
              <span className="text-gray-700 dark:text-gray-300">Female (Left Hand)</span>
            </label>
          </div>
        </div>

        {/* Palm Photo Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
            Palm Photo *
          </label>
          <p className="text-sm text-indigo-600 dark:text-indigo-400 mb-3 font-medium">
            {handInstruction}
          </p>

          <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center hover:border-indigo-500 transition-colors">
            <input
              type="file"
              id="palmPhoto"
              name="palmPhoto"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <label htmlFor="palmPhoto" className="cursor-pointer">
              <div className="flex flex-col items-center gap-2">
                <Upload className="w-8 h-8 text-gray-400" />
                <div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    JPG, PNG or WebP (Max 5MB)
                  </p>
                </div>
              </div>
            </label>
          </div>

          {photoPreview && (
            <div className="mt-4">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Preview:</p>
              <img
                src={photoPreview}
                alt="Palm preview"
                className="max-w-xs h-auto rounded-lg border border-gray-300 dark:border-gray-600"
              />
            </div>
          )}

          {errors.palmPhoto && (
            <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.palmPhoto}
            </p>
          )}
        </div>

        {/* Submit Error */}
        {errors.submit && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700 text-sm">{errors.submit}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition-colors duration-200"
        >
          {loading ? 'Submitting...' : 'Submit Booking Request'}
        </button>

        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          * All fields are required
        </p>
      </form>
    </div>
  );
}
