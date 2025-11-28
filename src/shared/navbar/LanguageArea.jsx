import { LanguageIcon } from "@/components/common/CustomIcons";
import React, { useEffect, useState } from "react";


// --- Helper Function to manage the Google Translate cookie ---
const setGoogleTranslateCookie = (langCode) => {
  const cookieName = "googtrans";
  const cookieValue = `/en/${langCode}`;

  // Clear existing cookies
  document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`;
  document.cookie = `${cookieName}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;

  // Set new cookie
  document.cookie = `${cookieName}=${cookieValue}; path=/; domain=${window.location.hostname}`;
  document.cookie = `${cookieName}=${cookieValue}; path=/`;
};

const LanguageArea = () => {
  const [selectedLanguage, setSelectedLanguage] = useState(
    localStorage.getItem("selectedLanguage") || "en"
  );

  // --- Load Google Translate Script ---
  useEffect(() => {
    if (window.googleTranslateElementInit) return;

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,ar",
          autoDisplay: false,
        },
        "google_translate_element"
      );
    };

    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  // --- Apply Selected Language ---
  useEffect(() => {
    localStorage.setItem("selectedLanguage", selectedLanguage);
    document.documentElement.lang = selectedLanguage;

    setGoogleTranslateCookie(selectedLanguage);

    const intervalId = setInterval(() => {
      const selectElement = document.querySelector(".goog-te-combo");
      if (selectElement) {
        if (selectElement.value !== selectedLanguage) {
          selectElement.value = selectedLanguage;
          selectElement.dispatchEvent(new Event("change", { bubbles: true }));
        }
        clearInterval(intervalId);
      }
    }, 200);

    return () => clearInterval(intervalId);
  }, [selectedLanguage]);

  // --- Toggle Language ---
  const toggleLanguage = () => {
    const newLang = selectedLanguage === "en" ? "ar" : "en";
    setSelectedLanguage(newLang);

    // Reload to apply language reliably
    setTimeout(() => {
      window.location.reload();
    }, 300);
  };

  return (
    <>
      <div id="google_translate_element" style={{ display: "none" }} />

      <span
        translate="no"
        onClick={toggleLanguage}
        title={selectedLanguage === "en" ? "Switch to Arabic" : "Switch to English"}
        className="w-10 h-10 xl:w-[42px] xl:h-[42px] border rounded-full flex justify-center items-center text-black hover:bg-primaryColor hover:text-white transition-all duration-300 cursor-pointer"
      >
        <LanguageIcon size={20} />
      </span>
    </>
  );
};

export default LanguageArea;
