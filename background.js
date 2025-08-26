// This background script is primarily for demonstrating how you would listen
// for requests. For modifying the body, we use the content script.
// You can use this to listen for specific request details if needed.

chrome.webRequest.onBeforeRequest.addListener(
  function(details) {
    // You could log requests here for debugging purposes
    // This is where you would block a request, but we don't need to for this use case.
    // return {cancel: true};
  },
  { urls: ["<all_urls>"] }
);
