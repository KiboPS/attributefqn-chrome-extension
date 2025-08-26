// content.js
// This script runs in the isolated world. It's job is to inject the
// actual patching script into the page's main world.

console.log("Isolated world script is running.");

const script = document.createElement('script');
script.src = chrome.runtime.getURL('interceptor.js');
script.onload = function() {
  this.remove();
};
(document.head || document.documentElement).appendChild(script);