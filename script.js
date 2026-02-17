    let realTimeData = {
            jobsPosted: 15432,
            activeUsers: 2847,
            avgHireTime: 14,
            countries: 68,
            jobCategories: [
                { name: "Tech & IT", jobs: 1250, icon: "fas fa-code" },
                { name: "Design", jobs: 842, icon: "fas fa-paint-brush" },
                { name: "Marketing", jobs: 956, icon: "fas fa-bullhorn" },
                { name: "Customer Support", jobs: 723, icon: "fas fa-headset" },
                { name: "Sales", jobs: 891, icon: "fas fa-chart-line" },
                { name: "Writing", jobs: 567, icon: "fas fa-file-alt" }
            ]
        };

 
        const jobs = [
            {
                id: 1,
                title: "Senior Frontend Developer",
                company: "TechVision Inc.",
                type: "Full-time",
                category: "tech",
                salary: "$120,000 - $150,000",
                location: "Remote (Global)",
                posted: "2 minutes ago",
                description: "Build innovative web applications using React, TypeScript, and modern frontend technologies.",
                logo: "💻",
                featured: true,
                applicants: 42
            },
            {
                id: 2,
                title: "Product Designer",
                company: "CreativeMinds",
                type: "Full-time",
                category: "design",
                salary: "$90,000 - $120,000",
                location: "Remote (US/Canada)",
                posted: "5 minutes ago",
                description: "Design user-centric products and experiences for our growing SaaS platform.",
                logo: "🎨",
                featured: true,
                applicants: 28
            },
            {
                id: 3,
                title: "Digital Marketing Manager",
                company: "GrowthHackers LLC",
                type: "Contract",
                category: "marketing",
                salary: "$80,000 - $100,000",
                location: "Remote (Anywhere)",
                posted: "15 minutes ago",
                description: "Lead digital marketing campaigns and drive customer acquisition.",
                logo: "📈",
                featured: false,
                applicants: 19
            },
            {
                id: 4,
                title: "DevOps Engineer",
                company: "CloudSystems",
                type: "Full-time",
                category: "tech",
                salary: "$130,000 - $160,000",
                location: "Remote (Global)",
                posted: "1 hour ago",
                description: "Implement and maintain CI/CD pipelines and cloud infrastructure.",
                logo: "☁️",
                featured: true,
                applicants: 37
            },
            {
                id: 5,
                title: "Sales Executive",
                company: "RevenueBoost",
                type: "Full-time",
                category: "sales",
                salary: "$70,000 + Commission",
                location: "Remote (US Only)",
                posted: "2 hours ago",
                description: "Drive sales growth and build relationships with enterprise clients.",
                logo: "💼",
                featured: false,
                applicants: 15
            },
            {
                id: 6,
                title: "Content Writer",
                company: "WordCraft Studio",
                type: "Part-time",
                category: "writing",
                salary: "$40 - $60/hour",
                location: "Remote (Anywhere)",
                posted: "3 hours ago",
                description: "Create engaging content for blogs, websites, and marketing materials.",
                logo: "✍️",
                featured: false,
                applicants: 23
            }
        ];

    
        const chatResponses = [
            "I can help you find remote jobs in your field. What role are you looking for?",
            "Our AI matching system analyzes your skills and preferences to find perfect matches.",
            "You can upload your resume to get personalized job recommendations.",
            "The average response time from employers on our platform is 2-3 business days.",
            "We have opportunities in 68 countries across various time zones.",
            "Would you like me to show you the latest tech jobs posted in the last hour?"
        ];

    
        document.addEventListener('DOMContentLoaded', function() {
            initializeApp();
        });

        function initializeApp() {
     
            renderCategories();
        
            renderJobs('all');
      
            renderFilters();
          
            setupEventListeners();
         
            startRealTimeUpdates();
           
            createParticles();
        
            setupScrollAnimations();
            
            setupNotifications();
        }

        function renderCategories() {
            const container = document.getElementById('categories-grid');
            realTimeData.jobCategories.forEach(category => {
                const card = document.createElement('div');
                card.className = 'category-card fade-in';
                card.innerHTML = `
                    <div class="category-icon">
                        <i class="${category.icon}"></i>
                    </div>
                    <h3>${category.name}</h3>
                    <p>Explore remote opportunities in ${category.name.toLowerCase()}</p>
                    <span class="job-count">${category.jobs.toLocaleString()}+ Jobs</span>
                `;
                container.appendChild(card);
            });
        }

        function renderJobs(filter) {
            const container = document.getElementById('job-grid');
            let filteredJobs = filter === 'all' ? jobs : jobs.filter(job => job.category === filter);
            
            container.innerHTML = '';
            filteredJobs.forEach(job => {
                const jobCard = createJobCard(job);
                container.appendChild(jobCard);
            });
            
       
            document.getElementById('job-count').textContent = 
                `Showing ${filteredJobs.length} jobs (${getRandomNumber(100, 500)} new today)`;
        }

        function createJobCard(job) {
            const card = document.createElement('div');
            card.className = 'job-card fade-in';
            card.innerHTML = `
                ${job.featured ? '<span class="job-featured">FEATURED</span>' : ''}
                <div class="job-header">
                    <div>
                        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
                            <div style="font-size: 24px;">${job.logo}</div>
                            <div>
                                <h3 class="job-title">${job.title}</h3>
                                <p class="job-company">${job.company}</p>
                            </div>
                        </div>
                    </div>
                    <span class="job-type">${job.type}</span>
                </div>
                <p style="color: var(--gray); margin-bottom: 20px;">${job.description}</p>
                <div class="job-details">
                    <div class="job-detail">
                        <i class="fas fa-money-bill-wave"></i> ${job.salary}
                    </div>
                    <div class="job-detail">
                        <i class="fas fa-map-marker-alt"></i> ${job.location}
                    </div>
                    <div class="job-detail">
                        <i class="far fa-clock"></i> ${job.posted}
                    </div>
                </div>
                <div class="job-status">
                    <div class="status-dot"></div>
                    <span>${job.applicants} applicants • ${getRandomNumber(5, 20)} viewing now</span>
                </div>
                <div class="job-actions">
                    <button class="btn btn-primary" onclick="applyForJob(${job.id})">Apply Now</button>
                    <button class="btn btn-outline" onclick="saveJob(${job.id})">
                        <i class="far fa-bookmark"></i> Save
                    </button>
                </div>
            `;
            return card;
        }

        function renderFilters() {
            const container = document.getElementById('filter-buttons');
            const filters = [
                { id: 'all', label: 'All Jobs' },
                { id: 'tech', label: 'Tech' },
                { id: 'design', label: 'Design' },
                { id: 'marketing', label: 'Marketing' },
                { id: 'sales', label: 'Sales' },
                { id: 'writing', label: 'Writing' }
            ];
            
            filters.forEach(filter => {
                const button = document.createElement('button');
                button.className = `filter-btn ${filter.id === 'all' ? 'active' : ''}`;
                button.textContent = filter.label;
                button.setAttribute('data-filter', filter.id);
                button.addEventListener('click', () => {
                    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');
                    renderJobs(filter.id);
                });
                container.appendChild(button);
            });
        }

        function setupEventListeners() {
     
            document.getElementById('mobile-menu-btn').addEventListener('click', function() {
                const nav = document.querySelector('nav ul');
                const navButtons = document.querySelector('.nav-buttons');
                nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
                navButtons.style.display = navButtons.style.display === 'flex' ? 'none' : 'flex';
            });

    
            document.getElementById('job-search-form').addEventListener('submit', function(e) {
                e.preventDefault();
                showNotification('Searching for jobs...', 'info');
     
                setTimeout(() => {
                    const searchTerm = document.getElementById('job-title').value;
                    if (searchTerm) {
                        showNotification(`Found ${getRandomNumber(5, 50)} jobs for "${searchTerm}"`, 'success');
                    }
                }, 1000);
            });

       
            document.getElementById('load-more-jobs').addEventListener('click', function() {
                showNotification('Loading more jobs...', 'info');
                setTimeout(() => {
                    showNotification('Added 6 new job listings', 'success');
                }, 1500);
            });

 
            document.getElementById('back-to-top').addEventListener('click', function() {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });

    
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                const backToTop = document.getElementById('back-to-top');
                const scrollTop = window.pageYOffset;
                
      
                if (scrollTop > 100) {
                    header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
                } else {
                    header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
                }

                backToTop.classList.toggle('visible', scrollTop > 300);
            });

  
            document.querySelectorAll('.modal').forEach(modal => {
                modal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        closeModal(this.id);
                    }
                });
            });

    
            document.getElementById('resume-file').addEventListener('change', function() {
                if (this.files.length > 0) {
                    showNotification('Resume selected: ' + this.files[0].name, 'success');
                }
            });
        }

        function startRealTimeUpdates() {
         
            setInterval(() => {
                updateLiveStats();
                updateRealTimeUpdateText();
            }, 30000);

      
            setInterval(() => {
                simulateNewJobPosting();
            }, 60000);

     
            setInterval(() => {
                updateActiveUsers();
            }, 10000);
        }

        function updateLiveStats() {
   
            realTimeData.jobsPosted += getRandomNumber(1, 10);
            document.getElementById('live-jobs').textContent = realTimeData.jobsPosted.toLocaleString();
            document.getElementById('stat-jobs').textContent = realTimeData.jobsPosted.toLocaleString();
            
     
            document.getElementById('stat-hired').textContent = '8,523';
            document.getElementById('stat-companies').textContent = '1,245';
            document.getElementById('stat-countries').textContent = realTimeData.countries;
        }

        function updateActiveUsers() {
            const change = getRandomNumber(-5, 10);
            realTimeData.activeUsers += change;
            if (realTimeData.activeUsers < 2800) realTimeData.activeUsers = 2800 + getRandomNumber(1, 20);
            document.getElementById('active-users').textContent = realTimeData.activeUsers.toLocaleString();
        }

        function updateRealTimeUpdateText() {
            const times = ['just now', '1 minute ago', '2 minutes ago', '5 minutes ago'];
            const time = times[getRandomNumber(0, times.length - 1)];
            document.getElementById('real-time-update').innerHTML = 
                `<i class="fas fa-sync-alt fa-spin" style="margin-right: 5px;"></i> Updated ${time}`;
        }

        function simulateNewJobPosting() {
            const jobTypes = ['tech', 'design', 'marketing', 'sales'];
            const type = jobTypes[getRandomNumber(0, jobTypes.length - 1)];
            const titles = {
                tech: ['Backend Developer', 'Data Scientist', 'DevOps Engineer', 'QA Engineer'],
                design: ['UX Designer', 'Product Designer', 'Visual Designer', 'Design Director'],
                marketing: ['SEO Specialist', 'Content Strategist', 'Growth Marketer', 'Brand Manager'],
                sales: ['Account Executive', 'Sales Development Rep', 'Partnership Manager']
            };
            
            const title = titles[type][getRandomNumber(0, titles[type].length - 1)];
            const companies = ['Google', 'Microsoft', 'Amazon', 'Spotify', 'Netflix', 'Airbnb'];
            const company = companies[getRandomNumber(0, companies.length - 1)];
            
            showNotification(`New ${type} job: ${title} at ${company}`, 'success');
            
   
            const category = realTimeData.jobCategories.find(c => c.name.toLowerCase().includes(type));
            if (category) {
                category.jobs += 1;
    
                document.querySelectorAll('.job-count').forEach(el => {
                    if (el.textContent.includes(category.name.split(' ')[0])) {
                        el.textContent = `${category.jobs.toLocaleString()}+ Jobs`;
                    }
                });
            }
        }

        function setupNotifications() {
       
            setTimeout(() => {
                showNotification('Welcome to WorkSphere! Start your remote job search today.', 'info');
            }, 2000);

       
            setInterval(() => {
                const notifications = [
                    { message: 'New remote jobs matching your profile have been posted!', type: 'info' },
                    { message: 'Your resume has been viewed by 5 recruiters this week', type: 'success' },
                    { message: 'Complete your profile to increase visibility by 70%', type: 'warning' },
                    { message: 'Trending: Remote Product Manager roles up 25% this month', type: 'info' }
                ];
                const notification = notifications[getRandomNumber(0, notifications.length - 1)];
                showNotification(notification.message, notification.type);
            }, 120000);
        }

        function showNotification(message, type = 'info') {
            const container = document.getElementById('notification-center');
            const notification = document.createElement('div');
            notification.className = 'notification';
            
            const icon = {
                info: 'fas fa-info-circle',
                success: 'fas fa-check-circle',
                warning: 'fas fa-exclamation-triangle',
                error: 'fas fa-exclamation-circle'
            }[type];
            
            const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            notification.innerHTML = `
                <i class="${icon}" style="color: var(--${type});"></i>
                <div class="notification-content">
                    <h4>WorkSphere Alert</h4>
                    <p>${message}</p>
                    <div class="notification-time">${time}</div>
                </div>
            `;
            
            container.appendChild(notification);
            
        
            setTimeout(() => {
                notification.style.opacity = '0';
                notification.style.transform = 'translateX(400px)';
                setTimeout(() => {
                    container.removeChild(notification);
                }, 300);
            }, 5000);
        }

        function setupScrollAnimations() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.1 });
            
            document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
        }

        function createParticles() {
            const container = document.getElementById('particles');
            for (let i = 0; i < 15; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.cssText = `
                    width: ${getRandomNumber(10, 60)}px;
                    height: ${getRandomNumber(10, 60)}px;
                    left: ${getRandomNumber(0, 100)}%;
                    opacity: ${getRandomNumber(10, 50) / 100};
                    animation-duration: ${getRandomNumber(20, 40)}s;
                    animation-delay: ${getRandomNumber(0, 10)}s;
                `;
                container.appendChild(particle);
            }
        }


        function toggleChat() {
            const chatWindow = document.getElementById('chat-window');
            chatWindow.classList.toggle('active');
        }

        function sendChatMessage() {
            const input = document.getElementById('chat-input');
            const message = input.value.trim();
            if (!message) return;
            
    
            addChatMessage(message, 'user');
            input.value = '';
            
     
            setTimeout(() => {
                const response = chatResponses[getRandomNumber(0, chatResponses.length - 1)];
                addChatMessage(response, 'bot');
            }, 1000);
        }

        function handleChatKeyPress(e) {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        }

        function addChatMessage(text, sender) {
            const container = document.getElementById('chat-messages');
            const message = document.createElement('div');
            message.className = `message ${sender}`;
            message.textContent = text;
            container.appendChild(message);
            container.scrollTop = container.scrollHeight;
        }

  
        function openModal(modalId) {
            document.getElementById(modalId).classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
            document.body.style.overflow = 'auto';
        }

   
        function applyForJob(jobId) {
            const job = jobs.find(j => j.id === jobId);
            showNotification(`Applying for "${job.title}" at ${job.company}...`, 'info');
            
   
            setTimeout(() => {
                showNotification(`Application submitted successfully! You'll hear back within 3-5 business days.`, 'success');
                job.applicants += 1;
                
       
                const jobCard = document.querySelector(`[onclick="applyForJob(${jobId})"]`).closest('.job-card');
                const status = jobCard.querySelector('.job-status span');
                status.textContent = `${job.applicants} applicants • ${getRandomNumber(5, 20)} viewing now`;
            }, 2000);
        }

        function saveJob(jobId) {
            const job = jobs.find(j => j.id === jobId);
            showNotification(`"${job.title}" saved to your favorites!`, 'success');
        }

        function uploadResume() {
            showNotification('Resume uploaded! AI analysis in progress...', 'info');
            setTimeout(() => {
                showNotification('Resume optimized! You\'ve been matched with 15 new jobs.', 'success');
                closeModal('upload-modal');
            }, 3000);
        }

 
        function getRandomNumber(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }