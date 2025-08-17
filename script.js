document.addEventListener("DOMContentLoaded", () => {
  // Animation 1: Staggered fade-in for dashboard elements
  function animateDashboardElements() {
    const elementsToAnimate = [document.querySelector(".income-tracker"), document.querySelector(".projects-container"), document.querySelector(".connect-section"), document.querySelector(".premium-card"), document.querySelector(".proposal-card")];

    elementsToAnimate.forEach((element, index) => {
      if (element) {
        element.classList.add("fade-in-element", `stagger-delay-${index + 1}`);
      }
    });
  }

  // Run the animation
  animateDashboardElements();

  // Animation 3: Handle notification indicator interaction
  const notificationButton = document.querySelector('button[aria-label="Notifications"]');
  const notificationIndicator = document.querySelector(".notification-indicator");

  if (notificationButton && notificationIndicator) {
    // Show notification indicator after a delay to simulate a new notification
    setTimeout(() => {
      notificationIndicator.style.display = "block";
    }, 3000);

    // Remove notification indicator when clicked
    notificationButton.addEventListener("click", () => {
      notificationIndicator.style.display = "none";

      // Show it again after some time for demo purposes
      setTimeout(() => {
        notificationIndicator.style.display = "block";
      }, 10000);
    });
  }

  // Date picker functionality
  const datePicker = document.getElementById("date-picker");
  const selectedDate = document.getElementById("selected-date");
  const dateDropdownBtn = document.getElementById("date-dropdown-btn");

  if (datePicker && selectedDate && dateDropdownBtn) {
    // Open the date picker when the label is clicked
    dateDropdownBtn.addEventListener("click", function () {
      // Try to use the modern showPicker method if available
      if (datePicker.showPicker) {
        datePicker.showPicker();
      } else {
        // Fallback for browsers without showPicker support
        datePicker.focus();
        // Create a synthetic click event as a fallback
        datePicker.click();
      }
    });

    // Update the displayed date when a new date is selected
    datePicker.addEventListener("change", function () {
      const date = new Date(this.value);
      const options = { year: "numeric", month: "long", day: "numeric" };
      selectedDate.textContent = date.toLocaleDateString("en-US", options);
    });
  }

  // Week dropdown functionality
  const weekDropdownBtn = document.getElementById("week-dropdown-btn");
  const weekDropdownLinks = document.querySelectorAll(".dropdown-content a");

  if (weekDropdownBtn && weekDropdownLinks.length > 0) {
    weekDropdownLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const period = this.textContent;
        weekDropdownBtn.textContent = period + " ";

        // Add the icon back
        const icon = document.createElement("i");
        icon.className = "fa-solid fa-chevron-down";
        icon.setAttribute("aria-hidden", "true");
        weekDropdownBtn.appendChild(icon);
      });
    });
  }

  // Initialize chart
  initializeChart();

  // Theme toggle functionality
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeText = document.getElementById("theme-text");

  // Check for saved theme preference or use preferred color scheme
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  // Set initial theme
  if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
    document.documentElement.setAttribute("data-theme", "dark");
    themeIcon.textContent = "☀️";
    themeText.textContent = "Light Mode";
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    themeIcon.textContent = "🌙";
    themeText.textContent = "Dark Mode";
  }

  // Toggle theme on button click
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    let newTheme;

    if (currentTheme === "light") {
      newTheme = "dark";
      themeIcon.textContent = "☀️";
      themeText.textContent = "Light Mode";
      themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
      newTheme = "light";
      themeIcon.textContent = "🌙";
      themeText.textContent = "Dark Mode";
      themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  });

  // Mobile menu functionality
  const mobileMenuButton = document.querySelector(".mobile-menu-button");
  const mobileMenuCloseButton = document.querySelector(".mobile-menu-close");
  const mobileMenu = document.getElementById("mobile-menu");

  if (mobileMenuButton && mobileMenuCloseButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      mobileMenu.classList.add("open");
      mobileMenu.setAttribute("aria-hidden", "false");
      mobileMenuButton.setAttribute("aria-expanded", "true");
      // Trap focus in the mobile menu
      trapFocus(mobileMenu);
    });

    mobileMenuCloseButton.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      mobileMenu.setAttribute("aria-hidden", "true");
      mobileMenuButton.setAttribute("aria-expanded", "false");
      // Return focus to the menu button
      mobileMenuButton.focus();
    });
  }

  // Premium button animation
  const premiumButton = document.querySelector(".premium-button");
  if (premiumButton) {
    premiumButton.addEventListener("click", () => {
      premiumButton.classList.add("clicked");

      // Add a crown animation
      const crown = document.createElement("span");
      crown.innerHTML = "👑";
      crown.className = "premium-crown-animation";
      crown.style.position = "absolute";
      crown.style.top = "50%";
      crown.style.left = "50%";
      crown.style.transform = "translate(-50%, -50%)";
      crown.style.fontSize = "2rem";
      crown.style.opacity = "0";
      crown.style.transition = "all 1s ease-out";
      crown.style.zIndex = "10";

      premiumButton.appendChild(crown);

      // Animate the crown
      setTimeout(() => {
        crown.style.opacity = "1";
        crown.style.transform = "translate(-50%, -150%)";
      }, 10);

      // Remove the crown after animation
      setTimeout(() => {
        crown.remove();
        premiumButton.classList.remove("clicked");
      }, 1000);
    });
  }

  // Connect button interactions
  const connectButtons = document.querySelectorAll(".connect-button");
  connectButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const icon = this.querySelector("i");

      // Change the icon and animate
      if (icon.classList.contains("fa-plus")) {
        icon.classList.remove("fa-plus");
        icon.classList.add("fa-check");
        this.style.backgroundColor = "var(--LogoOrange)";
        this.style.color = "white";
        this.setAttribute("aria-label", "Connected");

        // Add a pulse animation
        this.animate([{ transform: "scale(1)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }], {
          duration: 300,
          iterations: 1,
        });
      } else {
        icon.classList.remove("fa-check");
        icon.classList.add("fa-plus");
        this.style.backgroundColor = "";
        this.style.color = "";
        this.setAttribute("aria-label", "Connect");
      }
    });
  });

  // Initialize chart functionality
  function initializeChart() {
    const chartBars = document.querySelectorAll(".chart-bar");
    const dayLabels = document.querySelectorAll(".day-label");

    // Setup each chart bar
    chartBars.forEach((bar, index) => {
      const height = bar.getAttribute("data-height");
      const dot = bar.querySelector(".chart-dot");
      const line = bar.querySelector(".chart-line");

      // Position the dot and line based on height
      if (dot) {
        dot.style.top = `${height}px`;
      }

      if (line) {
        // Store the original height as a CSS variable for animation
        line.style.setProperty("--bar-height", `${150 - height}px`);
        // Set initial height to 0 for animation
        line.style.height = "0";
        line.style.top = `${height}px`;

        // Animation 2: Animate chart bars with staggered delay
        setTimeout(() => {
          line.classList.add("animate");
          // After animation completes, set the actual height
          setTimeout(() => {
            line.style.height = `${150 - height}px`;
          }, 1200); // Match animation duration
        }, 100 * index + 500); // Stagger the animations
      }

      // Add click event to the bar
      bar.addEventListener("click", () => {
        activateBar(index);
      });
    });

    // Add click events to day labels
    dayLabels.forEach((label, index) => {
      label.addEventListener("click", () => {
        activateBar(index);
      });
    });

    // Find the initially active bar and ensure it has tooltip and highlight
    const initialActiveBar = document.querySelector(".chart-bar.active");
    if (initialActiveBar) {
      const index = Array.from(chartBars).indexOf(initialActiveBar);

      // Make sure it has a tooltip
      if (!initialActiveBar.querySelector(".chart-amount")) {
        const amount = initialActiveBar.getAttribute("data-amount");
        addTooltip(initialActiveBar, amount);
      }

      // Make sure it has a highlight
      if (!initialActiveBar.querySelector(".chart-highlight")) {
        addHighlight(initialActiveBar);
      }
    }

    // Function to activate a specific bar
    function activateBar(index) {
      const bars = document.querySelectorAll(".chart-bar");
      const labels = document.querySelectorAll(".day-label");

      // Remove active class and elements from all bars
      bars.forEach((bar) => {
        bar.classList.remove("active");

        // Remove tooltip
        const tooltip = bar.querySelector(".chart-amount");
        if (tooltip) tooltip.remove();

        // Remove highlight
        const highlight = bar.querySelector(".chart-highlight");
        if (highlight) highlight.remove();
      });

      // Remove active class from all labels
      labels.forEach((label) => {
        label.classList.remove("active");
      });

      // Add active class to selected bar and label
      const selectedBar = bars[index];
      const selectedLabel = labels[index];

      if (selectedBar && selectedLabel) {
        selectedBar.classList.add("active");
        selectedLabel.classList.add("active");

        // Add tooltip to active bar
        const amount = selectedBar.getAttribute("data-amount");
        addTooltip(selectedBar, amount);

        // Add highlight to active bar
        addHighlight(selectedBar);
      }
    }

    // Function to add tooltip to a bar
    function addTooltip(bar, amount) {
      const tooltip = document.createElement("div");
      tooltip.className = "chart-amount";
      tooltip.textContent = amount;
      tooltip.style.display = "block";
      bar.appendChild(tooltip);
    }

    // Function to add highlight to a bar
    function addHighlight(bar) {
      const highlight = document.createElement("div");
      highlight.className = "chart-highlight";
      bar.appendChild(highlight);
    }
  }

  // Utility function to trap focus within an element (for modal accessibility)
  function trapFocus(element) {
    const focusableElements = element.querySelectorAll('a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Set focus on first element
    setTimeout(() => {
      firstElement.focus();
    }, 100);

    // Handle tab key to trap focus
    element.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        if (e.shiftKey) {
          // Shift + Tab
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          // Tab
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }

      // Close on Escape key
      if (e.key === "Escape") {
        const closeButton = element.querySelector(".mobile-menu-close");
        if (closeButton) {
          closeButton.click();
        }
      }
    });
  }
});
