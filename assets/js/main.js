// ByteForward - Main JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
  initializeApp()
})

// Initialize Application
function initializeApp() {
  initMobileNavigation()
  initSmoothScrolling()
  initContactForm()
  initFileUpload()
  initScrollAnimations()
  initSecurityGrid()
  initNavbarScrollEffect()
}

// Mobile Navigation
function initMobileNavigation() {
  const hamburger = document.querySelector('.hamburger')
  const navMenu = document.querySelector('.nav-menu')
  const navLinks = document.querySelectorAll('.nav-link')

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active')
      navMenu.classList.toggle('active')
    })

    // Close mobile menu when clicking on a nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active')
        navMenu.classList.remove('active')
      })
    })

    // Close mobile menu when clicking outside
    document.addEventListener('click', (event) => {
      if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
        hamburger.classList.remove('active')
        navMenu.classList.remove('active')
      }
    })
  }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]')
  const heroButtons = document.querySelectorAll('.hero-buttons a[href^="#"]');

  [...navLinks, ...heroButtons].forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault()
      const targetId = this.getAttribute('href')
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const navHeight = document.querySelector('.navbar').offsetHeight
        const targetPosition = targetSection.offsetTop - navHeight

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        })
      }
    })
  })
}

// Contact Form Handling
function initContactForm() {
  const contactForm = document.querySelector('.contact-form')

  if (contactForm) {
    // Validate first, then allow the form to submit to the form backend
    contactForm.addEventListener('submit', function(e) {
      const inputs = this.querySelectorAll('input[required], textarea[required]')
      let isFormValid = true

      // Validate all required fields before submission
      inputs.forEach(input => {
        if (!validateField(input)) {
          isFormValid = false
        }
      })

      // Validate file upload if present
      const fileInput = this.querySelector('input[type="file"]')
      if (fileInput && fileInput.files.length > 0) {
        if (!validateFileUpload(fileInput.files[0])) {
          isFormValid = false
        }
      }

      if (!isFormValid) {
        e.preventDefault()
        return false
      }

      // Show loading state for better UX
      const submitButton = this.querySelector('button[type="submit"]')
      submitButton.textContent = 'Sending...'
      submitButton.disabled = true

      // Allow form to submit normally to the form backend (FormSubmit)
      // FormSubmit will handle the redirect to the thank-you page via _next
    })

    // Add real-time validation
    const inputs = contactForm.querySelectorAll('input, textarea')
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        validateField(this)
      })

      input.addEventListener('input', function() {
        if (this.classList.contains('error')) {
          validateField(this)
        }
      })
    })
  }
}

// File Upload Initialization
function initFileUpload() {
  const fileInput = document.querySelector('#document-upload')
  const fileLabel = document.querySelector('.file-label')

  if (fileInput && fileLabel) {
    // File input change handler
    fileInput.addEventListener('change', handleFileSelection)

    // Drag and drop handlers
    fileLabel.addEventListener('dragover', handleDragOver)
    fileLabel.addEventListener('dragleave', handleDragLeave)
    fileLabel.addEventListener('drop', handleFileDrop)

    // Prevent default drag behaviors on the document
    document.addEventListener('dragover', preventDefaults)
    document.addEventListener('drop', preventDefaults)
  }
}

// Handle file selection
function handleFileSelection(e) {
  const file = e.target.files[0]
  if (file) {
    processFile(file)
  }
}

// Handle drag over
function handleDragOver(e) {
  preventDefaults(e)
  this.classList.add('drag-over')
}

// Handle drag leave
function handleDragLeave(e) {
  preventDefaults(e)
  this.classList.remove('drag-over')
}

// Handle file drop
function handleFileDrop(e) {
  preventDefaults(e)
  this.classList.remove('drag-over')

  const dt = e.dataTransfer
  const files = dt.files

  if (files.length > 0) {
    const fileInput = document.querySelector('#document-upload')
    fileInput.files = files
    processFile(files[0])
  }
}

// Prevent default behaviors
function preventDefaults(e) {
  e.preventDefault()
  e.stopPropagation()
}

// Process uploaded file
function processFile(file) {
  const uploadContainer = document.querySelector('.file-upload-container')

  // Remove any existing file preview
  const existingPreview = uploadContainer.querySelector('.file-preview')
  if (existingPreview) {
    existingPreview.remove()
  }

  // Validate file
  if (!validateFileUpload(file)) {
    return
  }

  // Show success status
  showFileStatus('success', `Selected: ${file.name} (${formatFileSize(file.size)})`)

  // Create file preview
  createFilePreview(file, uploadContainer)
}

// Validate file upload
function validateFileUpload(file) {
  const maxSize = 5 * 1024 * 1024 // 5MB
  const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain', 'image/jpeg', 'image/jpg', 'image/png']

  // Check file size
  if (file.size > maxSize) {
    showFileStatus('error', 'File size must be less than 5MB')
    return false
  }

  // Check file type
  if (!allowedTypes.includes(file.type)) {
    const extension = file.name.split('.').pop().toLowerCase()
    const allowedExtensions = ['pdf', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png']

    if (!allowedExtensions.includes(extension)) {
      showFileStatus('error', 'Invalid file type. Please upload PDF, DOC, DOCX, TXT, or image files.')
      return false
    }
  }

  return true
}

// Show file status
function showFileStatus(type, message) {
  const fileStatus = document.querySelector('.file-status')
  if (fileStatus) {
    fileStatus.className = `file-status ${type}`
    fileStatus.textContent = message
  }
}

// Create file preview
function createFilePreview(file, container) {
  const preview = document.createElement('div')
  preview.className = 'file-preview'

  preview.innerHTML = `
    <svg class="file-preview-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="2"/>
      <polyline points="14,2 14,8 20,8" stroke="currentColor" stroke-width="2"/>
      <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" stroke-width="2"/>
      <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" stroke-width="2"/>
    </svg>
    <div class="file-preview-info">
      <div class="file-preview-name">${file.name}</div>
      <div class="file-preview-size">${formatFileSize(file.size)}</div>
    </div>
    <button type="button" class="file-remove" title="Remove file">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="2"/>
        <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="2"/>
      </svg>
    </button>
  `

  // Add remove functionality
  const removeButton = preview.querySelector('.file-remove')
  removeButton.addEventListener('click', () => {
    const fileInput = document.querySelector('#document-upload')
    fileInput.value = ''
    preview.remove()
    showFileStatus('', '')
  })

  container.appendChild(preview)
}

// Format file size
function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes'

  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`
}

// Form Validation
function validateField(field) {
  const value = field.value.trim()
  const fieldName = field.name
  let isValid = true
  let errorMessage = ''

  // Remove existing error styling
  field.classList.remove('error')
  removeErrorMessage(field)

  switch (fieldName) {
  case 'name': {
    if (value.length < 2) {
      isValid = false
      errorMessage = 'Name must be at least 2 characters long.'
    }
    break
  }
  case 'email': {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      isValid = false
      errorMessage = 'Please enter a valid email address.'
    }
    break
  }
  case 'message': {
    if (value.length < 10) {
      isValid = false
      errorMessage = 'Message must be at least 10 characters long.'
    }
    break
  }
  }

  if (!isValid) {
    field.classList.add('error')
    showErrorMessage(field, errorMessage)
  }

  return isValid
}

// Show Error Message
function showErrorMessage(field, message) {
  const errorElement = document.createElement('span')
  errorElement.className = 'error-message'
  errorElement.textContent = message
  errorElement.style.color = '#ff6b35'
  errorElement.style.fontSize = '0.875rem'
  errorElement.style.marginTop = '0.5rem'
  errorElement.style.display = 'block'

  field.parentNode.appendChild(errorElement)
}

// Remove Error Message
function removeErrorMessage(field) {
  const errorMessage = field.parentNode.querySelector('.error-message')
  if (errorMessage) {
    errorMessage.remove()
  }
}


// Scroll Animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1'
        entry.target.style.transform = 'translateY(0)'
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animateElements = document.querySelectorAll('.service-card, .stat, .contact-item')
  animateElements.forEach(el => {
    el.style.opacity = '0'
    el.style.transform = 'translateY(30px)'
    el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
    observer.observe(el)
  })
}

// Security Grid Animation
function initSecurityGrid() {
  const gridItems = document.querySelectorAll('.grid-item')

  if (gridItems.length > 0) {
    setInterval(() => {
      // Remove active class from all items
      gridItems.forEach(item => item.classList.remove('active'))

      // Add active class to random items
      const numActive = Math.floor(Math.random() * 3) + 2 // 2-4 active items
      const activeIndices = []

      while (activeIndices.length < numActive) {
        const randomIndex = Math.floor(Math.random() * gridItems.length)
        if (!activeIndices.includes(randomIndex)) {
          activeIndices.push(randomIndex)
          gridItems[randomIndex].classList.add('active')
        }
      }
    }, 2000)
  }
}

// Navbar Scroll Effect
function initNavbarScrollEffect() {
  const navbar = document.querySelector('.navbar')
  let lastScrollY = window.scrollY

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY

    if (currentScrollY > 100) {
      navbar.style.background = 'rgba(10, 10, 10, 0.98)'
      navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)'
    } else {
      navbar.style.background = 'rgba(10, 10, 10, 0.95)'
      navbar.style.boxShadow = 'none'
    }

    // Hide/show navbar on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 200) {
      navbar.style.transform = 'translateY(-100%)'
    } else {
      navbar.style.transform = 'translateY(0)'
    }

    lastScrollY = currentScrollY
  })
}


// Add CSS animations
const style = document.createElement('style')
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    .form-group input.error,
    .form-group textarea.error {
        border-color: #ff6b35;
        box-shadow: 0 0 0 2px rgba(255, 107, 53, 0.2);
    }
`
document.head.appendChild(style)

// Error Handling
window.addEventListener('error', (e) => {
  console.error('ByteForward Error:', e.error)
})

// Performance Monitoring
if ('performance' in window) {
  window.addEventListener('load', () => {
    setTimeout(() => {
      const perf = performance.getEntriesByType('navigation')[0]
      console.log('ByteForward Load Time:', perf.loadEventEnd - perf.loadEventStart, 'ms')
    }, 0)
  })
}
