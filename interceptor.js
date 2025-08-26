// content.js

(function() {
  const open = window.XMLHttpRequest.prototype.open;
  const send = window.XMLHttpRequest.prototype.send;

  function capitalizeFirstLetter(string) {
  // Check if the string is not empty
  if (string.length === 0) {
    return "";
  }
  // Get the first character and convert it to uppercase
  const firstLetter = string.charAt(0).toUpperCase();
  // Get the rest of the string starting from the second character
  const restOfString = string.slice(1);
  // Combine the capitalized first letter with the rest of the string
  return firstLetter + restOfString;
}

  window.XMLHttpRequest.prototype.open = function(method, url) {
    console.log('intercapted')
    this._url = url;
    return open.apply(this, arguments);
  };


  window.XMLHttpRequest.prototype.send = function() {
    // Only intercept the response if it's the one we want to modify
    if (this._url && this._url.includes('/admin/form-to-get/app/productVariation')) {
      const self = this;
      const originalOnReadyStateChange = this.onreadystatechange;

      this.onreadystatechange = function() {
        if (this.readyState === 4 && this.status === 200) {

          try {
            // Get the original response text
            const originalResponse = this.responseText;
            const data = JSON.parse(originalResponse);

            if(data.items){
              data.items.forEach(item => {
                if(item.properties){
                  item.properties.forEach(property => {
                    //TODO: hardcod attributes from prod that arent
                    const ignoreList = []

                    if(ignoreList.indexOf(property.attributeFqn.toLowerCase()) != -1 ) {
                      
                      property.attributeFqn = capitalizeFirstLetter(property.attributeFqn);
                    }
                  })
                }
              })
            }
                        
            // Override the responseText and response properties
            Object.defineProperty(self, 'responseText', {
              value: JSON.stringify(data),
              writable: false
            });
            
            Object.defineProperty(self, 'response', {
              value: JSON.stringify(data),
              writable: false
            });

            console.log("Modified XHR data:", data);

          } catch (e) {
            console.error("Error parsing or modifying JSON from XHR:", e);
          }
        }

        // Call the original onreadystatechange handler if it exists
        if (originalOnReadyStateChange) {
          originalOnReadyStateChange.apply(this, arguments);
        }
      };
    }
    return send.apply(this, arguments);
  };
})();