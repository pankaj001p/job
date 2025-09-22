// PANKAJ'S SARKARI RESULT - JOB DETAIL SYSTEM
document.addEventListener('DOMContentLoaded', function() {
    console.log('Job detail system loaded!');
    
    let jobData = {};
    
    // Fetch and process jobs.json
    fetch('jobs.json')
        .then(response => response.json())
        .then(data => {
            // Check if we have the detailed jobs or the simplified ones
            if (data.latest_jobs && data.latest_jobs[0] && data.latest_jobs[0].id) {
                // Detailed job format
                data.latest_jobs.forEach(job => {
                    jobData[job.id] = job;
                });
            } else {
                // Simplified job format - create minimal job objects
                data.latest_jobs.forEach(job => {
                    const jobId = job.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
                    jobData[jobId] = {
                        id: jobId,
                        title: job.title,
                        posts: job.posts,
                        url: job.url,
                        category: job.category,
                        date: job.date,
                        status: job.status,
                        post_date: job.date ? new Date(job.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        }) + " 4:49 pm" : "September 18, 2025 4:49 pm",
                        short_details: `${job.title} with ${job.posts}. Apply before ${job.date}.`,
                        important_dates: [
                            `Online Apply Start Date: ${job.date}`,
                            `Online Apply Last Date: ${job.date}`
                        ],
                        application_fee: "General, OBC, EWS: ₹850/- | SC, ST, PH: ₹175/-",
                        payment_mode: "Debit Card, Credit Card, Internet Banking, IMPS, Cash Card/Mobile Wallet",
                        age_limits: {
                            "Minimum Age": "18 Years",
                            "Maximum Age": "28-40 Years (post wise)",
                            "note": "Age Relaxation Extra As Per Rules"
                        },
                        total_posts: job.posts,
                        vacancy_details: [
                            {"post_name": "Various Posts", "no_of_post": job.posts.replace(' Posts', ''), "vacancy_link": job.url}
                        ],
                        eligibility: [
                            {"post_name": "All Posts", "criteria": "Please check official notification for detailed eligibility criteria."}
                        ],
                        how_to_apply: `Interested candidates can apply online at ${job.url} before the last date.`,
                        selection_mode: [
                            "Written Examination",
                            "Interview",
                            "Document Verification"
                        ],
                        faq: [
                            {"question": "What is the last date for application?", "answer": `The last date for application is ${job.date}.`},
                            {"question": "How many posts are available?", "answer": `There are ${job.posts} available.`}
                        ],
                        related: [],
                        useful_links: [
                            {"text": "Apply Online", "url": job.url},
                            {"text": "Official Website", "url": job.url}
                        ]
                    };
                });
            }
        })
        .catch(error => console.error('Error loading jobs:', error));
    
    // Job buttons click handlers
    document.querySelectorAll('.tool-btn').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const jobId = this.dataset.jobId;
            if (jobId) {
                showJobDetail(jobId);
            } else {
                // Fallback to direct link if no job ID
                window.open(this.href, '_blank');
            }
        });
    });
    
    // Close modal
    document.querySelector('.job-close').addEventListener('click', function() {
        document.getElementById('job-detail-modal').style.display = 'none';
        document.body.style.overflow = '';
    });
    
    // Close on outside click
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('job-detail-modal');
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
    
    // Social sharing functions
    window.shareWhatsApp = function(element) {
        const jobTitle = element.closest('.job-modal-content').querySelector('#job-title').textContent;
        const message = `Check out this job: ${jobTitle}\n${window.location.origin}`;
        const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };
    
    window.shareTelegram = function(element) {
        const jobTitle = element.closest('.job-modal-content').querySelector('#job-title').textContent;
        const message = `Job Alert: ${jobTitle}\n${window.location.origin}`;
        const url = `https://t.me/share/url?url=${encodeURIComponent(window.location.origin)}&text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };
});

function showJobDetail(jobId) {
    const job = jobData[jobId];
    if (!job) {
        alert('Job details not available yet. Please try again later.');
        return;
    }
    
    const modal = document.getElementById('job-detail-modal');
    
    // Fill basic content
    document.getElementById('job-title').textContent = job.title;
    document.getElementById('job-date').textContent = `Post Date: ${job.post_date}`;
    document.getElementById('job-short-details').textContent = job.short_details;
    
    // Important Dates
    const datesUl = document.getElementById('job-important-dates');
    datesUl.innerHTML = '';
    if (job.important_dates && job.important_dates.length) {
        job.important_dates.forEach(date => {
            const li = document.createElement('li');
            li.textContent = date;
            datesUl.appendChild(li);
        });
    } else {
        datesUl.innerHTML = '<li>Dates to be announced</li>';
    }
    
    // Application Fee
    document.getElementById('job-fee').textContent = job.application_fee || "Fee details to be announced";
    document.getElementById('job-payment-mode').textContent = `Payment Mode (Online): ${job.payment_mode || "You can make the payment using Debit Card, Credit Card, Internet Banking"}`;
    
    // Age Limits
    const ageUl = document.getElementById('job-age-limits');
    ageUl.innerHTML = '';
    if (job.age_limits) {
        for (const [post, age] of Object.entries(job.age_limits)) {
            if (post !== 'note') {
                const li = document.createElement('li');
                li.textContent = `${post}: ${age}`;
                ageUl.appendChild(li);
            }
        }
        if (job.age_limits.note) {
            const noteLi = document.createElement('li');
            noteLi.textContent = job.age_limits.note;
            ageUl.appendChild(noteLi);
        }
    } else {
        ageUl.innerHTML = '<li>Age limit details to be announced</li>';
    }
    
    // Total Posts
    document.getElementById('job-total-posts').textContent = job.total_posts || "Various Posts";
    
    // Vacancy Table
    const vacancyTbody = document.getElementById('job-vacancy-table').querySelector('tbody');
    vacancyTbody.innerHTML = '';
    if (job.vacancy_details && job.vacancy_details.length) {
        job.vacancy_details.forEach(detail => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${detail.post_name}</td>
                <td>${detail.no_of_post}</td>
                <td><a href="${detail.vacancy_link}" target="_blank">View Details</a></td>
            `;
            vacancyTbody.appendChild(tr);
        });
    } else {
        vacancyTbody.innerHTML = '<tr><td colspan="3">Vacancy details to be announced</td></tr>';
    }
    
    // Eligibility Table
    const eligibilityTbody = document.getElementById('job-eligibility-table').querySelector('tbody');
    eligibilityTbody.innerHTML = '';
    if (job.eligibility && job.eligibility.length) {
        job.eligibility.forEach(elig => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${elig.post_name}</td>
                <td>${elig.criteria}</td>
            `;
            eligibilityTbody.appendChild(tr);
        });
    } else {
        eligibilityTbody.innerHTML = '<tr><td colspan="2">Eligibility criteria to be announced</td></tr>';
    }
    
    // How to Apply
    document.getElementById('job-how-apply').textContent = job.how_to_apply || `Interested candidates can apply online at ${job.url}`;
    
    // Selection Mode
    const selectionUl = document.getElementById('job-selection-mode');
    selectionUl.innerHTML = '';
    if (job.selection_mode && job.selection_mode.length) {
        job.selection_mode.forEach(mode => {
            const li = document.createElement('li');
            li.textContent = mode;
            selectionUl.appendChild(li);
        });
    } else {
        selectionUl.innerHTML = '<li>Selection process details to be announced</li>';
    }
    
    // FAQs
    const faqDiv = document.getElementById('job-faq-list');
    faqDiv.innerHTML = '';
    if (job.faq && job.faq.length) {
        job.faq.forEach(item => {
            const qP = document.createElement('p');
            qP.innerHTML = `<strong>Question: ${item.question}</strong>`;
            const aP = document.createElement('p');
            aP.innerHTML = `Answer: ${item.answer}`;
            faqDiv.appendChild(qP);
            faqDiv.appendChild(aP);
        });
    } else {
        faqDiv.innerHTML = '<p>Frequently asked questions will be available soon.</p>';
    }
    
    // Useful Links
    const linksUl = document.getElementById('job-useful-links');
    linksUl.innerHTML = '';
    if (job.useful_links && job.useful_links.length) {
        job.useful_links.forEach(link => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="${link.url}" target="_blank">${link.text}</a>`;
            linksUl.appendChild(li);
        });
    } else {
        linksUl.innerHTML = '<li><a href="' + job.url + '" target="_blank">Apply Online</a></li>';
    }
    
    // Action Buttons
    document.getElementById('apply-btn').href = job.url;
    document.getElementById('notification-btn').href = job.url;
    document.getElementById('syllabus-btn').href = job.url;
    
    // Load related jobs
    if (job.related && job.related.length) {
        loadRelatedJobs(job.related);
    } else {
        document.getElementById('related-jobs-list').innerHTML = '<p>No related jobs available at this time.</p>';
    }
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Load related jobs
function loadRelatedJobs(relatedIds) {
    const relatedContainer = document.getElementById('related-jobs-list');
    relatedContainer.innerHTML = '';
    
    relatedIds.forEach(id => {
        const job = jobData[id];
        if (job) {
            const div = document.createElement('div');
            div.className = 'related-job';
            div.innerHTML = `<a href="#" onclick="showJobDetail('${id}'); return false;">${job.title}</a>`;
            relatedContainer.appendChild(div);
        }
    });
    
    if (relatedContainer.children.length === 0) {
        relatedContainer.innerHTML = '<p>No related jobs available at this time.</p>';
    }
}