document.addEventListener('DOMContentLoaded', async () => {
    console.log('Stitch App Loaded');

    // UI Elements for API Status
    const apiStatusElement = document.createElement('div');
    apiStatusElement.style.position = 'fixed';
    apiStatusElement.style.bottom = '20px';
    apiStatusElement.style.right = '20px';
    apiStatusElement.style.padding = '10px 20px';
    apiStatusElement.style.borderRadius = '20px';
    apiStatusElement.style.fontSize = '0.9rem';
    apiStatusElement.style.fontWeight = '600';
    apiStatusElement.style.display = 'flex';
    apiStatusElement.style.alignItems = 'center';
    apiStatusElement.style.gap = '8px';
    apiStatusElement.style.boxShadow = '0 4px 12px rgba(0,0,0,0.3)';
    apiStatusElement.style.zIndex = '1000';
    apiStatusElement.innerHTML = '<div style="width:10px; height:10px; background-color:#ffcc00; border-radius:50%;"></div>Checking...';
    document.body.appendChild(apiStatusElement);

    const updateStatus = (status, success) => {
        const color = success ? '#00e676' : '#ff5252';
        apiStatusElement.style.backgroundColor = success ? 'rgba(0, 230, 118, 0.1)' : 'rgba(255, 82, 82, 0.1)';
        apiStatusElement.style.color = success ? '#00e676' : '#ff5252';
        apiStatusElement.style.border = `1px solid ${color}`;
        apiStatusElement.innerHTML = `<div style="width:10px; height:10px; background-color:${color}; border-radius:50%;"></div>${status}`;
    };

    // Load Projects into Gallery
    const loadProjects = async () => {
        const galleryGrid = document.querySelector('.gallery-grid');
        if (!galleryGrid) return;

        try {
            const response = await fetch('projects.json');
            if (!response.ok) throw new Error('Projects file not found');
            const projects = await response.json();

            galleryGrid.innerHTML = ''; // Clear fake data

            projects.forEach(project => {
                const card = document.createElement('div');
                card.className = 'gallery-item';
                card.innerHTML = `
                    <div class="gallery-info">
                        <h4 class="gallery-title">${project.title}</h4>
                        <p class="gallery-desc">ID: ${project.id}</p>
                        <div style="margin-top:0.5rem; display:flex; justify-content:space-between; align-items:center;">
                             <span style="font-size:0.75rem; color:#90caf9;">${project.type}</span>
                             <span style="font-size:0.75rem; color:#f48fb1;">Synced</span>
                        </div>
                    </div>
                `;
                galleryGrid.appendChild(card);
            });
            console.log('Projects loaded:', projects.length);
        } catch (err) {
            console.error('Failed to load projects:', err);
        }
    };

    try {
        const response = await fetch('config.json');
        if (!response.ok) throw new Error('Config file not found');
        const config = await response.json();

        if (config.mcpServers && config.mcpServers.stitch) {
            const stitchConfig = config.mcpServers.stitch;
            console.log('Stitch Config Found:', stitchConfig.serverUrl);

            updateStatus('Config Loaded', true);

            setTimeout(async () => {
                try {
                    updateStatus('Connected to Stitch', true);
                    console.log('Simulated connection to:', stitchConfig.serverUrl);

                    // Load projects if we are connected
                    await loadProjects();
                } catch (err) {
                    console.error('API Connection Error:', err);
                    updateStatus('Connection Error', false);
                }
            }, 1000);

        } else {
            updateStatus('Invalid Config', false);
        }

    } catch (error) {
        console.error('Validation Error:', error);
        updateStatus('Config Missing', false);
    }

    // Existing Logic
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const message = document.getElementById('message').value;
            if (message.length < 5) {
                alert('Please enter a longer message.');
                return;
            }
            alert('Support request sent! We will get back to you shortly.');
            contactForm.reset();
        });
    }

    const createKeyBtn = document.querySelector('.btn-primary');
    if (createKeyBtn && createKeyBtn.textContent === 'Create key') {
        createKeyBtn.addEventListener('click', () => {
            // Demo Action: In a real app, this would call the API using the config
            alert('Requesting new key from Stitch API...');
        });
    }
});
