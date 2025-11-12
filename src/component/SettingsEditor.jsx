import React, { useState } from "react";

const SettingsEditor = () => {
  // 1️⃣ State Management
  const [settingsData, setSettingsData] = useState({
    username: "",
    notificationFrequency: "daily",
    isTwoFactorEnabled: false,
    themePreference: "light",
  });

  const [isSaved, setIsSaved] = useState(false);

  // 2️⃣ Universal handleChange function
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettingsData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // 3️⃣ Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("✅ Final Settings Data:", settingsData);

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl border">
      <h2 className="text-2xl font-semibold text-center mb-5">
        SaaS Application Settings Editor
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Username Input */}
        <div>
          <label className="block font-medium mb-1" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            value={settingsData.username}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2 focus:ring focus:ring-blue-300"
            placeholder="Enter your username"
            required
          />
        </div>

        {/* Notification Frequency */}
        <div>
          <label className="block font-medium mb-1">
            Notification Frequency
          </label>
          <select
            name="notificationFrequency"
            value={settingsData.notificationFrequency}
            onChange={handleChange}
            className="w-full border rounded-md px-3 py-2"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="never">Never</option>
          </select>
        </div>

        {/* Two-Factor Authentication */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isTwoFactorEnabled"
            name="isTwoFactorEnabled"
            checked={settingsData.isTwoFactorEnabled}
            onChange={handleChange}
          />
          <label htmlFor="isTwoFactorEnabled" className="font-medium">
            Enable Two-Factor Authentication
          </label>
        </div>

        {/* Theme Preference */}
        <div>
          <span className="block font-medium mb-1">Theme Preference</span>
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-1">
              <input
                type="radio"
                name="themePreference"
                value="light"
                checked={settingsData.themePreference === "light"}
                onChange={handleChange}
              />
              <span>Light</span>
            </label>

            <label className="flex items-center space-x-1">
              <input
                type="radio"
                name="themePreference"
                value="dark"
                checked={settingsData.themePreference === "dark"}
                onChange={handleChange}
              />
              <span>Dark</span>
            </label>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Save Settings
        </button>
      </form>

      {/* Success Message */}
      {isSaved && (
        <p className="text-green-600 text-center mt-4">
          ✅ Settings saved successfully!
        </p>
      )}
    </div>
  );
};

export default SettingsEditor;
