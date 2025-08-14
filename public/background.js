// Background Script for Chrome Extension
console.log('Background script loaded');

// Storage setup
chrome.runtime.onInstalled.addListener(() => {
  console.log('Extension installed');
});

// Handle action button click to open side panel
chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ windowId: tab.windowId });
});

// Handle popup communication
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveData') {
    chrome.storage.local.set({ [request.key]: request.data });
    sendResponse({ success: true });
  } else if (request.action === 'loadData') {
    chrome.storage.local.get([request.key], (result) => {
      sendResponse({ data: result[request.key] });
    });
    return true; // Keep the message channel open for async response
  }
});

// Background timer functionality
let timers = {};

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'startTimer') {
    const timerId = request.timerId;
    timers[timerId] = setInterval(() => {
      // Send tick message to side panel
      chrome.runtime.sendMessage({
        action: 'timerTick',
        timerId: timerId
      });
    }, 1000);
    sendResponse({ success: true });
  } else if (request.action === 'stopTimer') {
    const timerId = request.timerId;
    if (timers[timerId]) {
      clearInterval(timers[timerId]);
      delete timers[timerId];
    }
    sendResponse({ success: true });
  }
});
