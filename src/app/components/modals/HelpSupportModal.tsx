import { useState } from "react";
import { X, HelpCircle, Mail, Phone, MessageSquare, Book, FileText, Search, Send } from "lucide-react";
import { Button } from "../ui/button";

interface HelpSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HelpSupportModal({ isOpen, onClose }: HelpSupportModalProps) {
  const [activeTab, setActiveTab] = useState<"faq" | "contact" | "docs">("faq");
  const [contactForm, setContactForm] = useState({
    subject: "",
    category: "technical",
    message: "",
  });

  const faqs = [
    {
      question: "How do I add a new reservation?",
      answer: "Navigate to the Reservations page and click the 'Add Reservation' button. Fill in the guest details, select room type, check-in and check-out dates, and click save.",
    },
    {
      question: "How can I manage room availability?",
      answer: "Go to the Room Management page where you can view all rooms, their current status, and update availability. You can mark rooms as available, occupied, or under maintenance.",
    },
    {
      question: "How do I generate financial reports?",
      answer: "Visit the Finance page and use the 'Generate Report' button. Select the date range and report type (daily, weekly, or monthly) to get detailed financial insights.",
    },
    {
      question: "Can I export data to Excel?",
      answer: "Yes, most data tables have an export button that allows you to download data in Excel or CSV format for further analysis.",
    },
    {
      question: "How do I respond to guest feedback?",
      answer: "In the Feedback section, click on any review to view details and use the 'Reply' button to send a response directly to the guest.",
    },
    {
      question: "How can I manage staff schedules?",
      answer: "Go to the Staff Management page where you can view all staff members, their departments, and schedules. Use the scheduling tools to assign shifts.",
    },
  ];

  const documentationLinks = [
    { title: "Getting Started Guide", icon: Book, description: "Learn the basics of the hotel management system" },
    { title: "User Manual", icon: FileText, description: "Complete documentation for all features" },
    { title: "Reservation Management", icon: FileText, description: "Guide to managing bookings and reservations" },
    { title: "Financial Reports", icon: FileText, description: "How to generate and analyze financial data" },
    { title: "Staff Management", icon: FileText, description: "Managing employees and schedules" },
    { title: "Guest Services", icon: FileText, description: "Providing excellent guest experiences" },
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Support ticket submitted! Our team will respond within 24 hours.");
    setContactForm({ subject: "", category: "technical", message: "" });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b dark:border-slate-700">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Help & Support</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-500 dark:text-slate-400" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b dark:border-slate-700">
          <button
            onClick={() => setActiveTab("faq")}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === "faq"
                ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <HelpCircle className="w-4 h-4" />
              FAQ
            </div>
          </button>
          <button
            onClick={() => setActiveTab("contact")}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === "contact"
                ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Contact Support
            </div>
          </button>
          <button
            onClick={() => setActiveTab("docs")}
            className={`flex-1 px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === "docs"
                ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Book className="w-4 h-4" />
              Documentation
            </div>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
          {/* FAQ Tab */}
          {activeTab === "faq" && (
            <div className="space-y-4">
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  placeholder="Search frequently asked questions..."
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <details
                    key={index}
                    className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg group"
                  >
                    <summary className="cursor-pointer text-sm font-medium text-slate-900 dark:text-slate-100 list-none flex items-center justify-between">
                      {faq.question}
                      <span className="text-slate-400 group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          )}

          {/* Contact Support Tab */}
          {activeTab === "contact" && (
            <div className="space-y-6">
              {/* Quick Contact Methods */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg">
                      <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Email</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">support@hotel.com</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-green-100 dark:bg-green-900/40 rounded-lg">
                      <Phone className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Phone</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">1-800-HOTEL-24</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    placeholder="Brief description of your issue"
                    required
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Category
                  </label>
                  <select
                    value={contactForm.category}
                    onChange={(e) => setContactForm({ ...contactForm, category: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="technical">Technical Issue</option>
                    <option value="account">Account & Billing</option>
                    <option value="feature">Feature Request</option>
                    <option value="training">Training & Documentation</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Describe your issue or question in detail..."
                    required
                    rows={6}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Support Ticket
                </Button>
              </form>

              <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  <strong>Response Time:</strong> Our support team typically responds within 24 hours during business days.
                  For urgent issues, please call our support hotline.
                </p>
              </div>
            </div>
          )}

          {/* Documentation Tab */}
          {activeTab === "docs" && (
            <div className="space-y-4">
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
                <input
                  type="text"
                  placeholder="Search documentation..."
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-3">
                {documentationLinks.map((doc, index) => (
                  <button
                    key={index}
                    className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors text-left"
                  >
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg">
                      <doc.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-slate-900 dark:text-slate-100 mb-1">
                        {doc.title}
                      </h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {doc.description}
                      </p>
                    </div>
                    <span className="text-slate-400 dark:text-slate-500">→</span>
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <div className="flex items-start gap-3">
                  <Book className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
                      Need More Help?
                    </h4>
                    <p className="text-xs text-blue-700 dark:text-blue-300">
                      Can't find what you're looking for? Contact our support team or schedule a training session
                      with one of our specialists.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
