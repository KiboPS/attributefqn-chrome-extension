# Payload Interceptor Chrome Extension

A Chrome extension that intercepts and modifies XHR requests for product variation data on specific Mozu commerce platform domains.

## What This Extension Does

This extension modifies API responses from the `/admin/form-to-get/app/productVariation` endpoint by:

1. **Intercepting XHR Requests**: Uses XMLHttpRequest prototype overriding to capture network requests
2. **Response Modification**: Parses JSON responses and modifies `attributeFqn` properties
3. **Attribute Capitalization**: Capitalizes the first letter of specific attribute names based on an ignore list

### Technical Details

- **Target URL**: `/admin/form-to-get/app/productVariation`
- **Modification Logic**: For each item's properties, if the `attributeFqn` is in the ignore list, it capitalizes the first letter
- **Current State**: The ignore list is empty (`[]`) at line 46 in `interceptor.js`

## Installation Instructions

### Install in Chrome Developer Mode

1. **Enable Developer Mode**:
   - Open Chrome and navigate to `chrome://extensions/`
   - Toggle "Developer mode" ON in the top-right corner

2. **Load the Extension**:
   - Click "Load unpacked" button
   - Navigate to and select the chrome-extension folder
   - The extension should appear in your extensions list

3. **Verify Installation**:
   - Look for "Payload Interceptor" in your extensions list
   - Ensure it's enabled (toggle should be blue/on)

### Test the Extension

1. Configure the target domain in the `manifest.json`
2. Navigate to the target domain: `https://{{tenantId}}.{{tenantPod}}.mozu.com/`
2. Open Chrome DevTools (F12)
3. Check the Console tab for:
   - "Isolated world script is running." (from content script)
   - "intercapted" [sic] (when XHR requests are made)
   - "Modified XHR data:" (when target endpoints are modified)

## File Structure

- `manifest.json` - Extension configuration and permissions
- `content.js` - Content script that injects the interceptor into the page
- `interceptor.js` - Main interception logic that modifies XHR responses
- `background.js` - Background service worker (not currently used)

## Modifying the attributeFqn Logic

To customize which attributes get capitalized:

1. Open `interceptor.js`
2. Locate the `ignoreList` array at line 46:
   ```javascript
   const ignoreList = []
   ```
3. Add attribute names (in lowercase) that should be capitalized:
   ```javascript
   const ignoreList = ["color", "size", "material"]
   ```
4. Reload the extension in Chrome:
   - Go to `chrome://extensions/`
   - Click the refresh icon on the "Payload Interceptor" extension

**Note**: The current logic capitalizes attributes that are IN the ignore list. To invert this behavior (capitalize everything EXCEPT ignore list items), change line 48 from:
```javascript
if(ignoreList.indexOf(property.attributeFqn.toLowerCase()) != -1 ) {
```
to:
```javascript
if(ignoreList.indexOf(property.attributeFqn.toLowerCase()) == -1 ) {
```

## Permissions

The extension requires:
- `webRequest` and `webRequestBlocking` permissions for intercepting requests
- Host permissions for`https://t28945.tp2.mozu.com/*`

## Development Notes

- The extension only affects the specific Mozu commerce platform domains
- XHR interception happens at the page level (not through Chrome's webRequest API)
- Console logging is enabled for debugging purposes
- The extension runs at `document_start` to ensure early injection