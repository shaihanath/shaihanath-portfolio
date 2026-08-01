// Shaihanath Khadheeja - Portfolio Script

document.addEventListener('DOMContentLoaded', () => {
  // --- Theme Toggle ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
      showToast('Switched to Sage Light Theme');
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
      showToast('Switched to Cloud Dark Theme');
    }
  });

  // --- Mobile Menu Toggle ---
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Close menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

  // --- Toast Notification System ---
  function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // --- Copy Buttons ---
  function setupCopy(btnId, textToCopy, label) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`${label} copied to clipboard!`);
      }).catch(err => {
        showToast(`Failed to copy: ${err}`);
      });
    });
  }

  setupCopy('copy-email-btn', 'shaihanath2412@gmail.com', 'Email');
  setupCopy('copy-email-hero', 'shaihanath2412@gmail.com', 'Email');
  setupCopy('copy-phone-btn', '9074886271', 'Phone number');

  // --- Project Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --- Resume Modal ---
  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtn = document.getElementById('open-resume-btn');
  const closeResumeBtn = document.getElementById('close-resume-btn');
  const printResumeBtn = document.getElementById('print-resume-btn');

  openResumeBtn.addEventListener('click', () => {
    resumeModal.classList.add('active');
  });

  closeResumeBtn.addEventListener('click', () => {
    resumeModal.classList.remove('active');
  });

  printResumeBtn.addEventListener('click', () => {
    window.print();
  });

  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) {
      resumeModal.classList.remove('active');
    }
  });

  // --- Interactive Terminal / CLI ---
  const cliModal = document.getElementById('cli-modal');
  const openCliBtn = document.getElementById('open-cli-btn');
  const closeCliBtn = document.getElementById('close-cli-btn');
  const cliInput = document.getElementById('cli-input');
  const cliOutput = document.getElementById('cli-output');
  const quickBtns = document.querySelectorAll('.quick-cmd-btn');

  openCliBtn.addEventListener('click', () => {
    cliModal.classList.add('active');
    setTimeout(() => cliInput.focus(), 100);
  });

  closeCliBtn.addEventListener('click', () => {
    cliModal.classList.remove('active');
  });

  cliModal.addEventListener('click', (e) => {
    if (e.target === cliModal) {
      cliModal.classList.remove('active');
    }
  });

  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      executeCommand(cmd);
    });
  });

  cliInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = cliInput.value.trim();
      if (cmd) {
        executeCommand(cmd);
        cliInput.value = '';
      }
    }
  });

  function appendCliRow(html, className = '') {
    const row = document.createElement('div');
    row.className = `cli-row ${className}`;
    row.innerHTML = html;
    cliOutput.appendChild(row);
    cliOutput.scrollTop = cliOutput.scrollHeight;
  }

  function executeCommand(cmd) {
    appendCliRow(`<span style="color:#38BDF8;">cloud-admin@shaihanath:~$</span> ${cmd}`);

    const lowerCmd = cmd.toLowerCase().trim();

    if (lowerCmd === 'clear') {
      cliOutput.innerHTML = '';
      return;
    }

    if (lowerCmd === 'help') {
      appendCliRow(`
        <div style="color: #F1F5F9;">Available Cloud CLI Commands:</div>
        <div>  <strong style="color:#38BDF8;">terraform plan</strong>  - Run IaC state check simulation</div>
        <div>  <strong style="color:#38BDF8;">aws status</strong>      - Check AWS EC2, S3, RDS resource state</div>
        <div>  <strong style="color:#38BDF8;">azure status</strong>    - Check Azure VMs & Blob Storage state</div>
        <div>  <strong style="color:#38BDF8;">migration stats</strong> - M365 to Google Workspace migration breakdown</div>
        <div>  <strong style="color:#38BDF8;">skills</strong>          - List Shaihanath's technical stack</div>
        <div>  <strong style="color:#38BDF8;">bio</strong>             - Display engineer background summary</div>
        <div>  <strong style="color:#38BDF8;">clear</strong>           - Clear terminal output screen</div>
      `);
      return;
    }

    if (lowerCmd.includes('terraform')) {
      appendCliRow('<span style="color:#A78BFA;">Initializing Terraform backend...</span>');
      setTimeout(() => {
        appendCliRow('<span style="color:#34D399;">✔ Terraform plan success: 4 resources to add, 0 to change, 0 to destroy.</span>');
        appendCliRow('<span style="color:#94A3B8;">+ aws_instance.web_server (Ubuntu 22.04 LTS, t3.micro)</span>');
        appendCliRow('<span style="color:#94A3B8;">+ aws_s3_bucket.static_assets (Private, Encrypted)</span>');
        appendCliRow('<span style="color:#94A3B8;">+ azurerm_linux_virtual_machine.app_vm (Standard_B1s)</span>');
        appendCliRow('<span style="color:#94A3B8;">+ azurerm_storage_account.blob_store (LRS Hot)</span>');
      }, 300);
      return;
    }

    if (lowerCmd.includes('aws')) {
      appendCliRow('<span style="color:#F59E0B;">Querying AWS Cloud Region us-east-1...</span>');
      setTimeout(() => {
        appendCliRow('🟢 EC2 Instances: 2 Running (Linux/Nginx, Windows/IIS)');
        appendCliRow('🟢 S3 Buckets: 3 Active (Static Website + Secure Access Policies)');
        appendCliRow('🟢 Route 53: Hosted Zone DNS Configured with Health Checks');
        appendCliRow('🟢 RDS MySQL: Connected with SSL Encryption');
      }, 300);
      return;
    }

    if (lowerCmd.includes('azure')) {
      appendCliRow('<span style="color:#60A5FA;">Querying Azure Resource Manager (East US)...</span>');
      setTimeout(() => {
        appendCliRow('🔵 Azure VMs: 1 Running (Ubuntu Server + Terraform Managed)');
        appendCliRow('🔵 Azure Blob Storage: Endpoint active, Public Website enabled');
        appendCliRow('🔵 Azure AD (Entra ID): Intune Device Enrollment Active');
      }, 300);
      return;
    }

    if (lowerCmd.includes('migration')) {
      appendCliRow('<span style="color:#34D399;">M365 ➔ Google Workspace Migration Status:</span>');
      appendCliRow('✔ User Mailboxes: 100% Migrated');
      appendCliRow('✔ Contacts & Calendars: Bi-directional Sync Completed');
      appendCliRow('✔ Security & IAM: Intune & Workspace Policies Enforced');
      return;
    }

    if (lowerCmd.includes('skill')) {
      appendCliRow('<strong>Cloud Platforms:</strong> AWS (EC2, S3, RDS, Route53), Azure (VMs, Storage)');
      appendCliRow('<strong>IaC & Automation:</strong> Terraform, Bash, PowerShell');
      appendCliRow('<strong>Web Servers & OS:</strong> Ubuntu Linux, Windows Server, Nginx, Apache, IIS');
      appendCliRow('<strong>SaaS & Security:</strong> Microsoft 365, Google Workspace, Intune, SSL/TLS, VPC');
      return;
    }

    if (lowerCmd.includes('bio')) {
      appendCliRow('Shaihanath Khadheeja | Cloud Engineer');
      appendCliRow('Experience in AWS, Azure, Terraform, Linux/Windows administration, and SaaS migrations.');
      appendCliRow('Education: Skill Diploma in Cloud Computing & BSc Mathematics.');
      return;
    }

    // Default unknown command
    appendCliRow(`<span style="color:#EF4444;">command not found: '${cmd}'. Type 'help' for command list.</span>`);
  }

  // --- Contact Form Submission Simulation ---
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    showToast(`Thank you, ${name}! Your message has been sent successfully.`);
    contactForm.reset();
  });

  // --- Project Modal Click Handlers ---
  document.querySelectorAll('.btn-project-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      const projId = btn.getAttribute('data-project');
      const projectTitles = {
        '1': 'Multi-Cloud Web Application Deployment',
        '2': 'Serverless Static Website Hosting',
        '3': 'Infrastructure Provisioning with Terraform',
        '4': 'SaaS Email & Data Migration'
      };
      const title = projectTitles[projId] || 'Project Details';
      showToast(`Opening architecture details for: ${title}`);
    });
  });
});
