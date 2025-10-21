// Compute API base (support file:// open)
const API_BASE = (location.origin === 'null' || location.protocol === 'file:')
  ? 'http://localhost:3000'
  : '';

const form = document.getElementById('report-form');
const submitBtn = document.getElementById('submit-btn');
const statusMessage = document.getElementById('status-message');

function showStatus(text, type) {
  statusMessage.textContent = text;
  statusMessage.className = `status-message status-${type}`;
  statusMessage.style.display = 'block';
  
  // Auto-hide success messages after 5 seconds
  if (type === 'success') {
    setTimeout(() => {
      statusMessage.style.display = 'none';
    }, 5000);
  }
}

function hideStatus() {
  statusMessage.style.display = 'none';
}

function getToken() {
  return localStorage.getItem('cw_token');
}

function isLoggedIn() {
  return !!getToken();
}

function setLoading(loading) {
  submitBtn.disabled = loading;
  submitBtn.textContent = loading ? 'Submitting...' : 'Submit';
}

// Check if user is logged in and update UI accordingly
function updateUIForAuthStatus() {
  const loggedIn = isLoggedIn();
  
  // You could add different styling or messaging here
  // For now, we'll use the same form for both authenticated and anonymous users
}

// Initialize UI based on auth status
updateUIForAuthStatus();

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideStatus();
    setLoading(true);

    try {
      const formData = new FormData();
      
      // Get form values
      const title = document.getElementById('title').value.trim();
      const description = document.getElementById('description').value.trim();
      const location = document.getElementById('location').value.trim();
      const photo = document.getElementById('photo').files[0];

      // Validate required fields
      if (!title) {
        showStatus('Please enter a title for your report.', 'error');
        setLoading(false);
        return;
      }

      if (!description) {
        showStatus('Please enter a description of the issue.', 'error');
        setLoading(false);
        return;
      }

      // Add form data
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category', 'Other'); // Default category, could be made selectable
      formData.append('priority', 'medium'); // Default priority
      
      if (location) {
        formData.append('address', location);
      }
      
      if (photo) {
        formData.append('photo', photo);
      }

      // Determine endpoint and headers based on authentication
      const token = getToken();
      let endpoint = '/api/reports/anonymous';
      let headers = {};

      if (token) {
        // User is logged in, use authenticated endpoint
        endpoint = '/api/reports';
        headers = { 'Authorization': `Bearer ${token}` };
      } else {
        // Anonymous submission - add optional reporter info
        const reporterName = prompt('Your name (optional):');
        const reporterEmail = prompt('Your email (optional):');
        
        if (reporterName) {
          formData.append('reporterName', reporterName);
        }
        if (reporterEmail) {
          formData.append('reporterEmail', reporterEmail);
        }
      }

      showStatus('Submitting your report...', 'info');

      const response = await fetch(`${API_BASE}${endpoint}`, {
        method: 'POST',
        headers: headers,
        body: formData
      });

      const responseText = await response.text();
      let data = null;
      
      try {
        data = responseText ? JSON.parse(responseText) : null;
      } catch (parseError) {
        console.error('Failed to parse response:', parseError);
      }

      if (!response.ok) {
        const errorMessage = (data && data.message) || responseText || `Failed to submit report (${response.status})`;
        showStatus(errorMessage, 'error');
        setLoading(false);
        return;
      }

      // Success!
      const referenceNumber = data.report?.referenceNumber || 'N/A';
      showStatus(
        `Report submitted successfully! Your reference number is: ${referenceNumber}. You can use this to track your report.`,
        'success'
      );

      // Reset form
      form.reset();
      
      // Show reference number prominently
      setTimeout(() => {
        showStatus(
          `Keep this reference number: ${referenceNumber}`,
          'info'
        );
      }, 2000);

    } catch (error) {
      console.error('Submission error:', error);
      showStatus(`Network error: ${error.message || 'Please check your connection and try again.'}`, 'error');
    } finally {
      setLoading(false);
    }
  });
}

// Add some interactivity to the file upload button
const fileInput = document.getElementById('photo');
const fileUploadButton = document.querySelector('.file-upload-button');

if (fileInput && fileUploadButton) {
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      // Update button text to show selected file
      const fileName = file.name.length > 20 ? file.name.substring(0, 20) + '...' : file.name;
      fileUploadButton.innerHTML = `<i class='bx bx-check'></i> ${fileName}`;
      fileUploadButton.style.backgroundColor = '#dcfce7';
      fileUploadButton.style.color = '#166534';
      fileUploadButton.style.borderColor = '#bbf7d0';
    } else {
      // Reset button text
      fileUploadButton.innerHTML = `<i class='bx bx-cloud-upload'></i> Add file`;
      fileUploadButton.style.backgroundColor = '#f3f4f6';
      fileUploadButton.style.color = '#2563eb';
      fileUploadButton.style.borderColor = '#d1d5db';
    }
  });
}

// Add smooth scrolling for better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add form validation feedback
const inputs = document.querySelectorAll('.form-input');
inputs.forEach(input => {
  input.addEventListener('blur', function() {
    if (this.hasAttribute('required') && !this.value.trim()) {
      this.style.borderColor = '#dc2626';
    } else {
      this.style.borderColor = '#d1d5db';
    }
  });

  input.addEventListener('input', function() {
    if (this.style.borderColor === 'rgb(220, 38, 38)') {
      this.style.borderColor = '#d1d5db';
    }
  });
});
