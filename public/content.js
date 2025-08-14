// Content Script for Chrome Extension
console.log('Content script loaded on:', window.location.href);

// Domain-specific note saving functionality
const currentDomain = window.location.hostname;

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getDomain') {
    sendResponse({ domain: currentDomain });
  }
});
