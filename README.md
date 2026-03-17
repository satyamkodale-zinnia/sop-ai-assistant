# SOP Suggestion Helper - Chrome Extension

A Chrome extension that captures text in real-time from specific Jira Service Management fields to suggest Standard Operating Procedures (SOPs) for ops teams.

## Current Features (v3.0 - Dual Field Capture)

- ✅ Real-time text capture from **both Summary and Description** fields
- ✅ Works without pressing Enter or redirecting
- ✅ Floating indicator showing both fields simultaneously
- ✅ **Targets Summary (input) and Description (rich text editor)**
- ✅ **Only runs on zinnia.atlassian.net/servicedesk**
- ✅ Shows individual and total character counts
- ✅ Handles dynamic content (React/SPA)
- ✅ Supports ProseMirror/Atlassian rich text editor

## Installation Instructions

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select this folder: `chrome_extention_v3`
5. The extension will be loaded and active!

## How to Test

1. **Load the extension** (see installation above)
2. **Navigate to**: `https://zinnia.atlassian.net/servicedesk`
3. **Create a new request** or open any form with Summary and Description fields
4. **Type in the Summary field** - purple floating box appears showing captured text
5. **Type in the Description field** - watch both fields update in real-time!
6. **Switch between fields** - both remain captured and displayed

### What You'll See:
- **Floating panel** in top-right with:
  - Summary text with character count
  - Description text with character count
  - Active field indicator
  - Total character count
- **Real-time updates** as you type (no Enter needed!)
- **Console logs** showing captured text (press F12 to view)

### Important Notes:
- **Only works on Zinnia Jira Service Management** (for security and performance)
- **Captures both regular input AND rich text editor**
- Extension won't activate on other websites
- Description field uses ProseMirror editor (full rich text support)

## Project Structure

```
chrome_extention_v3/
├── manifest.json       # Extension configuration (Manifest V3)
├── content.js          # Main logic - monitors input fields
├── content.css         # Styles for floating indicator
├── popup.html          # Extension popup UI
├── popup.js            # Popup functionality
└── README.md           # This file
```

## How It Works

1. **Content Script** (`content.js`) runs on every webpage
2. **Monitors all input fields** using event listeners
3. **Captures text on every keystroke** using the `input` event
4. **Displays in real-time** in a floating indicator box
5. **No server communication yet** - just local capture for testing

## Next Steps / Roadmap

### Phase 1: Basic Text Capture ✅
- [x] Real-time text monitoring
- [x] Visual feedback
- [x] Field identification

### Phase 2: Portal-Specific Integration ✅
- [x] Configure CSS selectors for specific fields
- [x] Add URL pattern matching for Zinnia Jira portal
- [x] Target Summary field (input type)
- [x] Target Description field (contenteditable/rich text)

### Phase 3: SOP Analysis
- [ ] Send captured text to backend API
- [ ] Implement debouncing (don't send on every keystroke)
- [ ] Process text for SOP matching

### Phase 4: Suggestions UI
- [ ] Display SOP suggestions in floating panel
- [ ] Allow clicking to view full SOP
- [ ] Track which SOPs are used

## Configuration (Current Setup)

Target fields configured in `content.js`:

```javascript
const TARGET_FIELDS = {
  summary: {
    selectors: [
      'input#summary',
      'input[name="summary"]',
      'input[data-testid="request-field-summary-input"]'
    ],
    label: 'Summary',
    type: 'input'
  },
  description: {
    selectors: [
      'div#ak-editor-textarea',
      'div.ProseMirror[contenteditable="true"]',
      'div[role="textbox"][aria-label="Description"]'
    ],
    label: 'Description',
    type: 'contenteditable'
  }
};
```

Portal URL patterns in `manifest.json`:
- `*://zinnia.atlassian.net/servicedesk/*`
- `*://zinnia.atlassian.net/jira/servicedesk/*`

### Field Types Supported:
- **Regular inputs** (`<input>`, `<textarea>`) - uses `.value`
- **Rich text editors** (`contenteditable` divs) - uses `.textContent`

## Technical Details

- **Manifest Version**: V3 (latest Chrome extension format)
- **Permissions**: activeTab, storage, all_urls
- **Real-time Capture**: Uses `input` event (fires on every keystroke)
- **Dynamic Content**: Mutation observer for single-page apps
- **No Enter Required**: Captures text immediately without form submission

## Troubleshooting

**Extension not working?**
1. Refresh the webpage after loading the extension
2. Check Chrome DevTools Console for any errors
3. Make sure the extension is enabled in chrome://extensions/

**Not seeing the floating box?**
1. Click on an input field
2. Start typing
3. Look in the top-right corner of the page
4. Check if any other elements are overlapping (z-index issue)

## Questions Answered

✅ **Can we read text in real-time?** YES! Using the `input` event
✅ **Without hitting Enter?** YES! Captures on every keystroke
✅ **Without redirection?** YES! Works on the same page
✅ **Can we target specific fields?** YES! Targeting Summary field on Jira
✅ **Works on Zinnia portal?** YES! Configured for zinnia.atlassian.net

## What's New in v3.0

- 🎯 **Dual field monitoring** - Captures BOTH Summary and Description
- 📝 **Rich text editor support** - Works with ProseMirror/Atlassian editor
- 🔒 **Site-specific** - Only runs on Zinnia Jira Service Management
- 📊 **Character counters** - Individual counts + total combined count
- 🔄 **SPA support** - Works with Jira's dynamic content loading
- 🎨 **Enhanced UI** - Two-field display with separate character counts
- ⚡ **Multiple event handlers** - Captures input from contenteditable reliably

## Developer Notes

- Console logs show captured text for debugging
- Easy to extend for API integration
- Ready for SOP database connection
- Scalable architecture for future features
