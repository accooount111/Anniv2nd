<?php
// Check if this is an API request
if (strpos($_SERVER['REQUEST_URI'], '/api/') === 0) {
    require 'api.php';
    exit;
}

// Serve the React app
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="A romantic 3D flipbook for my 2nd Anniversary">
    <title>Our Anniversary</title>
    
    <!-- Import Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Abril+Fatface&display=swap" rel="stylesheet">
    
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --background: rgb(253, 245, 248);
            --foreground: rgb(114, 32, 53);
            --primary: rgb(224, 102, 153);
            --primary-foreground: rgb(255, 255, 255);
            --secondary: rgb(248, 237, 243);
            --secondary-foreground: rgb(98, 32, 50);
            --muted: rgb(248, 237, 243);
            --muted-foreground: rgb(145, 93, 111);
            --accent: rgb(239, 217, 228);
            --accent-foreground: rgb(106, 36, 67);
            --border: rgb(235, 219, 228);
            --input: rgb(235, 219, 228);
            --ring: rgb(224, 102, 153);
            --radius: 0.75rem;
            --font-display: 'Abril Fatface', serif;
            --font-body: 'EB Garamond', serif;
            --font-hand: 'EB Garamond', serif;
        }

        body {
            background: var(--background);
            color: var(--foreground);
            font-family: var(--font-body);
            font-size: 16px;
            line-height: 1.6;
            letter-spacing: 0.2px;
            background-image: 
                radial-gradient(at 100% 0%, rgba(230, 154, 180, 0.5) 0px, transparent 50%),
                radial-gradient(at 0% 100%, rgba(233, 159, 184, 0.5) 0px, transparent 50%);
            background-attachment: fixed;
            antialiased: true;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        h1, h2, h3, h4, h5, h6 {
            font-family: var(--font-display);
            letter-spacing: 0.03em;
            font-weight: 400;
            color: rgba(114, 32, 53, 0.9);
        }

        h1 { font-size: 2.5rem; letter-spacing: 0.05em; line-height: 1.1; }
        h2 { font-size: 1.8rem; letter-spacing: 0.04em; line-height: 1.2; }
        h3 { font-size: 1.4rem; }
        h4 { font-size: 1.2rem; }
        h5 { font-size: 1.05rem; }
        h6 { font-size: 0.95rem; }

        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }

        /* Flipbook Styles */
        #flipbook-container {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            padding: 40px 20px;
        }

        .book {
            width: 100%;
            max-width: 600px;
            height: 500px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 20px 30px -10px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            overflow: hidden;
            position: relative;
        }

        .book-page {
            width: 100%;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 40px;
            text-align: center;
            background: linear-gradient(135deg, #fffbf0 0%, #fff5f0 100%);
            position: absolute;
            opacity: 0;
            transition: opacity 0.6s ease;
        }

        .book-page.active {
            opacity: 1;
            position: relative;
        }

        .book-page p {
            font-family: var(--font-body);
            font-size: 1.2rem;
            line-height: 1.8;
            color: var(--foreground);
            max-width: 400px;
        }

        .controls {
            display: flex;
            justify-content: center;
            gap: 20px;
            margin-top: 30px;
            flex-wrap: wrap;
        }

        button {
            padding: 10px 20px;
            background: var(--primary);
            color: var(--primary-foreground);
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-family: var(--font-body);
            font-size: 1rem;
            transition: all 0.3s ease;
        }

        button:hover {
            background: rgb(214, 82, 133);
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(224, 102, 153, 0.2);
        }

        button:active {
            transform: translateY(0);
        }

        button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .page-indicator {
            text-align: center;
            margin-top: 20px;
            color: var(--muted-foreground);
            font-size: 0.95rem;
        }

        /* Admin Panel */
        .admin-container {
            max-width: 900px;
            margin: 0 auto;
            padding: 40px 20px;
        }

        .admin-header {
            margin-bottom: 40px;
            text-align: center;
        }

        .admin-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
        }

        @media (max-width: 768px) {
            .admin-content { grid-template-columns: 1fr; }
        }

        .pages-list {
            background: var(--secondary);
            border-radius: 8px;
            padding: 20px;
            max-height: 600px;
            overflow-y: auto;
        }

        .page-item {
            background: white;
            padding: 15px;
            margin-bottom: 10px;
            border-radius: 6px;
            border-left: 4px solid var(--primary);
        }

        .page-item h4 {
            margin-bottom: 8px;
            font-size: 1.1rem;
        }

        .page-item p {
            font-size: 0.9rem;
            color: var(--muted-foreground);
            margin-bottom: 10px;
        }

        .page-item-actions {
            display: flex;
            gap: 10px;
        }

        .page-item-actions button {
            padding: 6px 12px;
            font-size: 0.85rem;
        }

        .form-section {
            background: var(--secondary);
            border-radius: 8px;
            padding: 20px;
        }

        .form-group {
            margin-bottom: 15px;
        }

        label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: var(--foreground);
        }

        input, textarea {
            width: 100%;
            padding: 10px;
            border: 1px solid var(--border);
            border-radius: 6px;
            font-family: var(--font-body);
            font-size: 1rem;
            resize: vertical;
        }

        textarea {
            min-height: 100px;
        }

        input:focus, textarea:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(224, 102, 153, 0.1);
        }

        .char-count {
            font-size: 0.85rem;
            color: var(--muted-foreground);
            margin-top: 5px;
        }

        .back-button {
            margin-bottom: 30px;
        }

        .nav-buttons {
            display: flex;
            gap: 10px;
            justify-content: center;
            flex-wrap: wrap;
        }

        .nav-buttons a {
            display: inline-block;
            padding: 10px 20px;
            background: var(--primary);
            color: var(--primary-foreground);
            text-decoration: none;
            border-radius: 6px;
            transition: all 0.3s ease;
        }

        .nav-buttons a:hover {
            background: rgb(214, 82, 133);
        }

        .loading {
            text-align: center;
            padding: 40px;
            color: var(--muted-foreground);
        }

        .error-message {
            background: #fee;
            color: #c33;
            padding: 15px;
            border-radius: 6px;
            margin-bottom: 20px;
            border-left: 4px solid #c33;
        }

        .success-message {
            background: #efe;
            color: #3c3;
            padding: 15px;
            border-radius: 6px;
            margin-bottom: 20px;
            border-left: 4px solid #3c3;
        }

        ::-webkit-scrollbar {
            width: 8px;
        }

        ::-webkit-scrollbar-track {
            background: transparent;
        }

        ::-webkit-scrollbar-thumb {
            background: rgba(224, 102, 153, 0.2);
            border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
            background: rgba(224, 102, 153, 0.4);
        }
    </style>
</head>
<body>
    <div id="app"></div>

    <script>
        const API_BASE = '/api';
        let currentPage = 0;
        let allPages = [];
        let isAdmin = false;

        async function fetchPages() {
            try {
                const response = await fetch(`${API_BASE}/pages`);
                allPages = await response.json();
                return allPages;
            } catch (error) {
                console.error('Error fetching pages:', error);
                return [];
            }
        }

        function renderFlipbook() {
            const app = document.getElementById('app');
            app.innerHTML = `
                <div id="flipbook-container">
                    <div style="width: 100%; max-width: 700px;">
                        <div class="book" id="book">
                            ${allPages.map((page, index) => `
                                <div class="book-page ${index === currentPage ? 'active' : ''}">
                                    <p>${escapeHtml(page.content)}</p>
                                </div>
                            `).join('')}
                        </div>
                        
                        <div class="controls">
                            <button onclick="previousPage()" ${currentPage === 0 ? 'disabled' : ''}>← Previous</button>
                            <button onclick="nextPage()" ${currentPage === allPages.length - 1 ? 'disabled' : ''}>Next →</button>
                            <button onclick="goToAdmin()">✎ Edit</button>
                        </div>
                        
                        <div class="page-indicator">Page ${currentPage + 1} of ${allPages.length}</div>
                    </div>
                </div>
            `;
        }

        function renderAdmin() {
            const app = document.getElementById('app');
            app.innerHTML = `
                <div class="admin-container">
                    <button class="back-button" onclick="backToFlipbook()">← Back to Flipbook</button>
                    
                    <div class="admin-header">
                        <h1>Edit Anniversary Pages</h1>
                        <p>Add, edit, or remove pages from your flipbook</p>
                    </div>

                    <div id="message-container"></div>

                    <div class="admin-content">
                        <div class="pages-list">
                            <h3>Current Pages</h3>
                            <div id="pages-list-content">Loading...</div>
                        </div>

                        <div class="form-section">
                            <h3>Add or Edit Page</h3>
                            <form onsubmit="savePage(event)">
                                <div class="form-group">
                                    <label for="page-id">Page ID (leave blank for new):</label>
                                    <input type="number" id="page-id" min="1">
                                </div>
                                
                                <div class="form-group">
                                    <label for="page-order">Order:</label>
                                    <input type="number" id="page-order" min="1" required>
                                </div>
                                
                                <div class="form-group">
                                    <label for="page-content">Content (max 200 characters):</label>
                                    <textarea id="page-content" maxlength="200" required onkeyup="updateCharCount()"></textarea>
                                    <div class="char-count"><span id="char-count">0</span>/200 characters</div>
                                </div>
                                
                                <button type="submit">Save Page</button>
                                <button type="button" onclick="resetForm()">Clear Form</button>
                            </form>
                        </div>
                    </div>
                </div>
            `;

            updatePagesList();
        }

        function updatePagesList() {
            const container = document.getElementById('pages-list-content');
            if (allPages.length === 0) {
                container.innerHTML = '<p style="color: var(--muted-foreground);">No pages yet</p>';
                return;
            }

            container.innerHTML = allPages.map(page => `
                <div class="page-item">
                    <h4>Page ${page.pageOrder}</h4>
                    <p>${escapeHtml(page.content)}</p>
                    <div class="page-item-actions">
                        <button onclick="editPage(${page.id})">Edit</button>
                        <button onclick="deletePage(${page.id})" style="background: #dc3545;">Delete</button>
                    </div>
                </div>
            `).join('');
        }

        function editPage(id) {
            const page = allPages.find(p => p.id === id);
            if (page) {
                document.getElementById('page-id').value = page.id;
                document.getElementById('page-order').value = page.pageOrder;
                document.getElementById('page-content').value = page.content;
                updateCharCount();
            }
        }

        async function savePage(e) {
            e.preventDefault();
            const id = document.getElementById('page-id').value;
            const order = parseInt(document.getElementById('page-order').value);
            const content = document.getElementById('page-content').value;

            if (!content.trim()) {
                showMessage('Please enter content', 'error');
                return;
            }

            try {
                if (id) {
                    // Update
                    const response = await fetch(`${API_BASE}/pages/${id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ pageOrder: order, content })
                    });
                    if (!response.ok) throw new Error('Failed to update');
                    showMessage('Page updated successfully!', 'success');
                } else {
                    // Create
                    const response = await fetch(`${API_BASE}/pages`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ pageOrder: order, content })
                    });
                    if (!response.ok) throw new Error('Failed to create');
                    showMessage('Page created successfully!', 'success');
                }

                resetForm();
                await fetchPages();
                updatePagesList();
            } catch (error) {
                showMessage('Error saving page: ' + error.message, 'error');
            }
        }

        async function deletePage(id) {
            if (!confirm('Are you sure you want to delete this page?')) return;

            try {
                const response = await fetch(`${API_BASE}/pages/${id}`, { method: 'DELETE' });
                if (!response.ok) throw new Error('Failed to delete');
                showMessage('Page deleted successfully!', 'success');
                await fetchPages();
                updatePagesList();
            } catch (error) {
                showMessage('Error deleting page: ' + error.message, 'error');
            }
        }

        function resetForm() {
            document.getElementById('page-id').value = '';
            document.getElementById('page-order').value = '';
            document.getElementById('page-content').value = '';
            updateCharCount();
        }

        function updateCharCount() {
            const textarea = document.getElementById('page-content');
            const count = textarea.value.length;
            document.getElementById('char-count').textContent = count;
        }

        function showMessage(msg, type) {
            const container = document.getElementById('message-container');
            const className = type === 'error' ? 'error-message' : 'success-message';
            container.innerHTML = `<div class="${className}">${msg}</div>`;
            setTimeout(() => { container.innerHTML = ''; }, 3000);
        }

        function nextPage() {
            if (currentPage < allPages.length - 1) {
                currentPage++;
                renderFlipbook();
            }
        }

        function previousPage() {
            if (currentPage > 0) {
                currentPage--;
                renderFlipbook();
            }
        }

        function goToAdmin() {
            isAdmin = true;
            renderAdmin();
        }

        function backToFlipbook() {
            isAdmin = false;
            currentPage = 0;
            renderFlipbook();
        }

        function escapeHtml(text) {
            const map = {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            };
            return text.replace(/[&<>"']/g, m => map[m]);
        }

        // Initialize
        (async () => {
            await fetchPages();
            renderFlipbook();
        })();
    </script>
</body>
</html>
