'use client';

import Image from 'next/image';
import { Clock, Calendar, Sparkles } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

type SessionDay = {
  day: string;
  time: string;
  highlight?: boolean;
};

export function MeditationSession() {
  const sessionDays: SessionDay[] = [
    { day: 'Monday', time: '8:00 AM - 9:00 AM' },
    { day: 'Tuesday', time: '8:00 AM - 9:00 AM' },
    { day: 'Wednesday', time: '8:00 AM - 9:00 AM' },
    { day: 'Thursday', time: '8:00 AM - 9:00 AM' },
    { day: 'Friday', time: '8:00 AM - 9:00 AM' },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-100 dark:bg-indigo-900/30 rounded-full -mr-32 -mt-32 filter blur-3xl opacity-70"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 dark:bg-purple-900/20 rounded-full -ml-48 -mb-48 filter blur-3xl opacity-70"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-900/50 mb-4">
            <Sparkles className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Daily Meditation Sessions</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Join us for peaceful morning meditation sessions to start your day with clarity and intention.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Schedule */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <Calendar className="w-6 h-6 mr-2 text-indigo-600 dark:text-indigo-400" />
              Session Schedule
            </h3>
            
            <div className="space-y-4">
              {sessionDays.map((session, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors duration-200"
                >
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 mr-3"></div>
                    <span className="font-medium text-gray-900 dark:text-white">{session.day}</span>
                  </div>
                  <div className="flex items-center text-indigo-600 dark:text-indigo-400">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{session.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-indigo-50 dark:bg-indigo-900/30 rounded-lg border border-indigo-100 dark:border-indigo-800">
              <h4 className="font-semibold text-indigo-900 dark:text-indigo-200 mb-2">What to Expect:</h4>
              <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="text-indigo-500 mr-2">•</span>
                  <span>Guided meditation techniques</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-500 mr-2">•</span>
                  <span>Breathing exercises</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-500 mr-2">•</span>
                  <span>Mindfulness practices</span>
                </li>
                <li className="flex items-start">
                  <span className="text-indigo-500 mr-2">•</span>
                  <span>Peaceful environment</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
              alt="Peaceful meditation session"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Morning Serenity</h3>
                <p className="text-gray-200">Start your day with peace and mindfulness</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-baseline mb-6 bg-white dark:bg-gray-800 px-6 py-3 rounded-full shadow-md">
            <span className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">₹100</span>
            <span className="ml-2 text-gray-600 dark:text-gray-300">/ month</span>
          </div>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="/pricing#meditation"
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-full transition-colors duration-300 shadow-lg hover:shadow-indigo-500/30 inline-flex items-center"
            >
              <span className="mr-2">💳</span>
              Subscribe & Pay Online
            </a>
            <a
              href="https://wa.me/917384523907?text=Hello%2C%20I%20would%20like%20to%20join%20the%20daily%20meditation%20sessions.%20Please%20provide%20me%20with%20more%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-full transition-colors duration-300 shadow-lg inline-flex items-center"
            >
              <FaWhatsapp className="mr-2" />
              Book via WhatsApp
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            Pay online with PayPal or contact us via WhatsApp • ₹100/month
          </p>
        </div>
      </div>
    </section>
  );
}
