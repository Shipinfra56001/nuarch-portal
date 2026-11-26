/* ------------------------------------------------------------------
   Meetings tab configuration
   1. Deploy Code.gs as a Web App (see steps in the Apps Script file)
   2. Paste the Web App URL (ends with /exec) into API_URL below
   3. If you set SHARED_KEY in Code.gs, put the same value in API_KEY
------------------------------------------------------------------- */
window.MEETINGS_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbyey0LJhKA4D66HnOKey6oIO97H5askPXKP8YP3UpkuEUw01ikFBfx1CDPpk5-1tmgJTg/exec",          // e.g. "https://script.google.com/macros/s/AKfy.../exec"
  API_KEY: "",          // must match SHARED_KEY in Code.gs (leave "" if unused)
  SHEET_ID: "1H7uZLU_tdvjLE6ku5dAn_DKb9w48el237zfNWPw2cOA",
  GID: "1552291686"     // "Priority Meeting" tab (used for read-only fallback)
};
