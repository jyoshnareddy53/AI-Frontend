import { useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Bell, Globe, Trash2, AlertTriangle } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("en");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-secondary-500 mt-1">Customize your preferences</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        {/* Appearance */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Appearance</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {theme === "dark" ? (
                <Moon className="w-5 h-5 text-secondary-500" />
              ) : (
                <Sun className="w-5 h-5 text-amber-500" />
              )}
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-secondary-500">Toggle dark theme</p>
              </div>
            </div>
            <button
              onClick={toggleTheme}
              className={`relative w-12 h-7 rounded-full transition-colors ${
                theme === "dark" ? "bg-primary-600" : "bg-secondary-300"
              }`}
            >
              <motion.div
                animate={{ x: theme === "dark" ? 20 : 2 }}
                className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm"
              />
            </button>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Notifications</h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-secondary-500" />
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-sm text-secondary-500">Get notified about analysis completion</p>
              </div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`relative w-12 h-7 rounded-full transition-colors ${
                notifications ? "bg-primary-600" : "bg-secondary-300"
              }`}
            >
              <motion.div
                animate={{ x: notifications ? 20 : 2 }}
                className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm"
              />
            </button>
          </div>
        </Card>

        {/* Language */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Language</h3>
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-secondary-500" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="p-6 border-red-200 dark:border-red-800">
          <h3 className="font-semibold text-red-600 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Danger Zone
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Delete Account</p>
              <p className="text-sm text-secondary-500">Permanently delete your account and all data</p>
            </div>
            <Button variant="danger" size="sm" onClick={() => setDeleteModalOpen(true)}>
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Delete Account Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Account"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm">
            This action cannot be undone. All your resumes, analyses, and account data will be permanently deleted.
          </div>
          <p className="text-secondary-600 dark:text-secondary-400 text-sm">
            Are you sure you want to delete your account?
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setDeleteModalOpen(false)}>
              Delete Account
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
