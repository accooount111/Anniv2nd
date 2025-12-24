# Infinity Free Setup Guide

Your anniversary flipbook is now ready for Infinity Free hosting!

## What Changed
- ✅ PHP backend (instead of Node.js)
- ✅ Same romantic UI and functionality
- ✅ JSON file storage (no database needed)
- ✅ Same pink theme and fonts
- ✅ Admin panel still works with the same secret URL

## Deployment Steps

### 1. Upload Files to Infinity Free
1. Log in to your Infinity Free control panel
2. Use File Manager or FTP to upload these files to your public_html folder:
   ```
   public/
   ├── index.php
   ├── api.php
   └── .htaccess
   
   data/
   └── pages.json (will be created automatically)
   
   .htaccess (root level)
   ```

3. Create a `data` folder with write permissions (755)

### 2. File Structure
```
public_html/
├── .htaccess
├── public/
│   ├── index.php
│   ├── api.php
│   └── .htaccess
├── data/
│   └── pages.json (auto-created)
```

### 3. Access Your App
- **Main page**: `https://yourdomain.com/`
- **Edit pages**: Click the "✎ Edit" button, or manually add `?admin=true` to URL
- The edit button will take you directly to the secret admin panel

### 4. Data Storage
- All pages are stored in `data/pages.json`
- The file is created automatically on first run
- Make sure the `data` folder has write permissions (755)

## Features
✅ 3D flipbook with pagination
✅ Beautiful pink romantic theme with elegant fonts
✅ Hidden admin panel to add/edit/delete pages
✅ Character count indicator (200 char limit per page)
✅ Responsive design
✅ No database needed
✅ Zero external dependencies

## Admin Panel
Access by clicking "✎ Edit" on the main page:
- **Add Pages**: Fill form and click "Save Page"
- **Edit Pages**: Click "Edit" on any page to modify
- **Delete Pages**: Click "Delete" to remove a page
- **Character Limit**: 200 characters per page (indicator shows usage)
- **Page Order**: Set the order each page appears in the flipbook

## Troubleshooting

### Pages not loading
- Ensure `data` folder exists and has write permissions (755)
- Check if `.htaccess` files are uploaded correctly

### Admin panel not accessible
- Click "✎ Edit" button on the main page
- Or clear browser cache if URL routing issues occur

### Character limit showing wrong count
- The limit is 200 characters per page
- Indicator updates as you type

## Initial Data
The app comes pre-loaded with 7 sample pages. Edit them with your own messages using the admin panel!

---
Happy Anniversary! 💕
