// Content script - runs on Jira Service Management
console.log('SOP Suggestion Helper loaded - Targeting specific fields!');

// Configuration - Target specific fields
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

// Store captured data
let capturedData = {
  summary: '',
  description: ''
};

// Create a floating indicator to show captured text (Zinnia branded)
function createFloatingIndicator() {
  const indicator = document.createElement('div');
  indicator.id = 'sop-text-indicator';
  
  indicator.innerHTML = `
    <div class="sop-title-bar">
      <span class="sop-title">📝 SOP Helper</span>
      <div class="sop-window-controls">
        <button type="button" class="sop-btn sop-btn-minimize" title="Minimize" aria-label="Minimize">−</button>
        <button type="button" class="sop-btn sop-btn-expand" title="Expand" aria-label="Expand">⤢</button>
        <button type="button" class="sop-btn sop-btn-close" title="Close" aria-label="Close">×</button>
      </div>
    </div>
    
    <div class="sop-body">
    <div class="sop-header">
      <span>SOP Helper - Jira Monitor</span>
      <span class="sop-badge">ACTIVE</span>
    </div>
    <div class="sop-field-section">
      <div class="sop-field-label">
        <span>📌 Summary:</span>
        <span id="sop-summary-count" class="sop-char-count">0 chars</span>
      </div>
      <div id="sop-summary-text" class="sop-field-content">
        Waiting for input...
      </div>
    </div>
    
    <div class="sop-field-section">
      <div class="sop-field-label">
        <span>📝 Description:</span>
        <span id="sop-description-count" class="sop-char-count">0 chars</span>
      </div>
      <div id="sop-description-text" class="sop-field-content sop-description-content">
        Waiting for input...
      </div>
    </div>
    
    <div class="sop-footer">
      <div>Active Field: <span id="sop-field-name">None</span></div>
      <div>Total Characters: <span id="sop-total-count">0</span></div>
    </div>
    </div>
  `;
  
  document.body.appendChild(indicator);
  
  // Attach window control handlers
  const bodyEl = indicator.querySelector('.sop-body');
  const minimizeBtn = indicator.querySelector('.sop-btn-minimize');
  const expandBtn = indicator.querySelector('.sop-btn-expand');
  const closeBtn = indicator.querySelector('.sop-btn-close');
  
  minimizeBtn.addEventListener('click', () => {
    indicator.classList.toggle('sop-minimized');
    expandBtn.textContent = indicator.classList.contains('sop-minimized') ? '⤢' : '⤡';
    expandBtn.title = indicator.classList.contains('sop-minimized') ? 'Expand' : 'Restore';
  });
  
  expandBtn.addEventListener('click', () => {
    if (indicator.classList.contains('sop-minimized')) {
      indicator.classList.remove('sop-minimized');
      expandBtn.textContent = '⤢';
      expandBtn.title = 'Expand';
    } else {
      indicator.classList.toggle('sop-expanded');
      expandBtn.textContent = indicator.classList.contains('sop-expanded') ? '⤡' : '⤢';
      expandBtn.title = indicator.classList.contains('sop-expanded') ? 'Restore' : 'Expand';
    }
  });
  
  closeBtn.addEventListener('click', () => {
    indicator.style.display = 'none';
  });
  
  return indicator;
}

// Initialize the indicator when DOM is ready
let indicator;
let summaryTextDiv;
let summaryCountDiv;
let descriptionTextDiv;
let descriptionCountDiv;
let fieldNameDiv;
let totalCountDiv;

function initIndicator() {
  if (!indicator) {
    indicator = createFloatingIndicator();
    summaryTextDiv = document.getElementById('sop-summary-text');
    summaryCountDiv = document.getElementById('sop-summary-count');
    descriptionTextDiv = document.getElementById('sop-description-text');
    descriptionCountDiv = document.getElementById('sop-description-count');
    fieldNameDiv = document.getElementById('sop-field-name');
    totalCountDiv = document.getElementById('sop-total-count');
  }
}

// Function to update the indicator with real-time text
function updateIndicator(fieldType, text, fieldLabel) {
  if (!indicator) initIndicator();
  
  indicator.style.display = 'block';
  
  // Update the appropriate field display
  if (fieldType === 'summary') {
    capturedData.summary = text;
    summaryTextDiv.textContent = text || 'Empty...';
    summaryCountDiv.textContent = `${text ? text.length : 0} chars`;
  } else if (fieldType === 'description') {
    capturedData.description = text;
    descriptionTextDiv.textContent = text || 'Empty...';
    descriptionCountDiv.textContent = `${text ? text.length : 0} chars`;
  }
  
  // Update active field name
  fieldNameDiv.textContent = fieldLabel || fieldType;
  
  // Calculate total characters
  const totalChars = (capturedData.summary?.length || 0) + (capturedData.description?.length || 0);
  totalCountDiv.textContent = totalChars;
  
  console.log(`✅ Captured ${fieldType} (${text ? text.length : 0} chars):`, text?.substring(0, 50) + (text?.length > 50 ? '...' : ''));
}

// Helper function to get text from element (handles input and contenteditable)
function getElementText(element, fieldType) {
  const config = TARGET_FIELDS[fieldType];
  
  if (config.type === 'contenteditable') {
    // For rich text editors (contenteditable divs)
    return element.textContent || element.innerText || '';
  } else {
    // For regular input fields
    return element.value || '';
  }
}

// Find and attach listeners to target fields only
function attachListeners() {
  let foundFields = [];
  
  // Search for each target field
  for (const [fieldType, config] of Object.entries(TARGET_FIELDS)) {
    for (const selector of config.selectors) {
      const element = document.querySelector(selector);
      
      if (element && !element.dataset.sopListener) {
        // Mark as having listener
        element.dataset.sopListener = 'true';
        
        console.log(`✅ Found target field: ${fieldType} using selector: ${selector}`);
        console.log(`   Field type: ${config.type}`);
        foundFields.push(fieldType);
        
        // Real-time input event (fires on every keystroke)
        element.addEventListener('input', function(e) {
          const text = getElementText(e.target, fieldType);
          updateIndicator(fieldType, text, config.label);
          
          // Future: Send to API for SOP suggestions
          // Example: sendToSOPAPI({ summary: capturedData.summary, description: capturedData.description });
        });
        
        // For contenteditable, also listen to DOMCharacterDataModified
        if (config.type === 'contenteditable') {
          element.addEventListener('DOMCharacterDataModified', function(e) {
            const text = getElementText(element, fieldType);
            updateIndicator(fieldType, text, config.label);
          });
        }
        
        // Focus event to show indicator and capture existing text
        element.addEventListener('focus', function(e) {
          const text = getElementText(e.target, fieldType);
          updateIndicator(fieldType, text, config.label);
        });
        
        // Keyup as additional fallback for contenteditable
        if (config.type === 'contenteditable') {
          element.addEventListener('keyup', function(e) {
            const text = getElementText(e.target, fieldType);
            updateIndicator(fieldType, text, config.label);
          });
        }
        
        // Blur event to potentially hide (optional)
        element.addEventListener('blur', function(e) {
          // Keep indicator visible even after blur
          // Can add auto-hide logic here if needed
        });
        
        break; // Found the field, no need to try other selectors
      }
    }
  }
  
  if (foundFields.length > 0) {
    console.log(`🎯 Monitoring ${foundFields.length} target field(s):`, foundFields);
  } else {
    console.log('⏳ Target fields not found yet, will keep watching...');
  }
  
  return foundFields.length;
}

// Initialize on page load
function initialize() {
  initIndicator();
  const found = attachListeners();
  
  if (found === 0) {
    console.log('🔍 No target fields found yet. Watching for dynamic content...');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize);
} else {
  initialize();
}

// Re-attach listeners for dynamically added elements (Jira uses React/SPA)
let observerTimer = null;
const observer = new MutationObserver((mutations) => {
  // Debounce to avoid excessive calls
  if (observerTimer) clearTimeout(observerTimer);
  
  observerTimer = setTimeout(() => {
    attachListeners();
  }, 500);
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Message listener for communication with popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getStatus') {
    sendResponse({
      status: 'active',
      message: 'Extension is monitoring input fields'
    });
  }
});
