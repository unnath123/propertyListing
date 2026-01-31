# Admin User Guide

This guide explains how to use the admin dashboard to manage property listings.

## Getting Started

### First Login

1. Navigate to `/admin/login`
2. Enter your admin email and password
3. You'll be redirected to the dashboard

### Dashboard Overview

The dashboard shows:
- **Total Listings**: All listings in the system
- **Published Listings**: Currently visible to public
- **Total Inquiries**: All inquiries received
- **New Inquiries**: Unread inquiries requiring attention

## Managing Listings

### Creating a New Listing

1. Click **"Listings"** in the sidebar
2. Click **"+ New Listing"** button
3. Fill in the form:
   - **Title**: Property name/title
   - **Price**: Property price (numbers only)
   - **Category**: Select from Residential, Commercial, Land, Industrial
   - **Location**: City, area, or general location
   - **Description**: Detailed property description
   - **Status**: Draft (hidden) or Published (visible)
   - **Featured**: Check to feature on homepage
   - **New**: Check to show "New" badge
4. Click **"Save Listing"**

### Adding Images

1. After saving a listing, scroll to the **Media** section
2. Click **"Choose File"** and select an image
3. Images are automatically optimized and uploaded
4. Click **"Set Cover"** to set the main image
5. Use **"Delete"** to remove unwanted images

**Tips:**
- Upload high-quality images for best results
- First image becomes cover by default
- Images are automatically resized and optimized
- Supported formats: JPG, PNG, GIF, WebP

### Editing a Listing

1. Go to **Listings** page
2. Click **"Edit"** next to the listing
3. Make your changes
4. Click **"Save Listing"**

### Changing Listing Status

**Quick Status Change:**
1. On the Listings page, use the status dropdown
2. Select: Draft, Published, Sold, or Archived

**Status Meanings:**
- **Draft**: Not visible to public, work in progress
- **Published**: Visible to all visitors
- **Sold**: Marked as sold, still visible but marked
- **Archived**: Hidden from public, kept for records

### Deleting a Listing

1. Click **"Delete"** next to the listing
2. Confirm deletion
3. **Warning**: This permanently deletes the listing and all associated media

## Managing Inquiries

### Viewing Inquiries

1. Click **"Inquiries"** in the sidebar
2. See all inquiries in a table
3. Filter by status using the dropdown

### Inquiry Statuses

- **New**: Just received, needs attention
- **Contacted**: You've responded to the inquiry
- **Archived**: Old or resolved inquiries

### Updating Inquiry Status

1. Use the status dropdown in the inquiries table
2. Change status as you handle inquiries
3. Helps track which inquiries need follow-up

### Viewing Inquiry Details

1. Click **"View Details"** next to an inquiry
2. See full message and contact information
3. Contact the inquirer directly via email/phone

### Exporting Inquiries

1. Click **"Export CSV"** button
2. Download includes all inquiry data
3. Use for CRM import or record keeping

## Best Practices

### Listing Management

1. **Use Descriptive Titles**
   - Include property type and key features
   - Example: "3BR Modern Home with Pool - Downtown"

2. **Write Detailed Descriptions**
   - Include all important features
   - Mention nearby amenities
   - Highlight unique selling points

3. **Add Multiple Images**
   - Show exterior, interior, key rooms
   - Include neighborhood photos if relevant
   - Use high-quality, well-lit images

4. **Set Appropriate Categories**
   - Helps visitors find relevant properties
   - Improves search functionality

5. **Use Attributes**
   - Add bedrooms, bathrooms, square footage
   - Include year built, lot size, etc.
   - Helps with filtering

### Inquiry Management

1. **Respond Promptly**
   - Mark as "Contacted" when you respond
   - Follow up within 24 hours

2. **Keep Records**
   - Export CSV regularly
   - Archive old inquiries monthly

3. **Track Status**
   - Update status as you handle inquiries
   - Helps identify follow-ups needed

## SEO Tips

### Meta Information

When creating/editing listings, you can add:
- **Meta Title**: Custom title for search engines
- **Meta Description**: Brief description for search results
- **Meta Keywords**: Relevant keywords (comma-separated)

**Best Practices:**
- Keep meta title under 60 characters
- Meta description should be 150-160 characters
- Use relevant, natural keywords
- Include location in keywords

### URL Slugs

- Slugs are automatically generated from titles
- Make titles SEO-friendly
- Include location and property type in title

## Troubleshooting

### Can't Upload Images

- Check file size (max 10MB)
- Ensure file is JPG, PNG, GIF, or WebP
- Verify S3 credentials are configured
- Check browser console for errors

### Listing Not Showing Publicly

- Verify status is set to "Published"
- Check if listing has a cover image
- Ensure required fields are filled

### Can't Login

- Verify email and password are correct
- Clear browser cache and cookies
- Check if account exists (contact developer)

### Images Not Loading

- Verify S3 bucket is configured correctly
- Check S3 bucket permissions
- Ensure CORS is properly set up
- Check image URLs in browser console

## Keyboard Shortcuts

- **Ctrl/Cmd + S**: Save listing (when in form)
- **Esc**: Close modals/dialogs

## Support

For technical issues or questions:
1. Check this guide first
2. Review error messages in browser console
3. Contact your system administrator

## Feature Roadmap

Future enhancements may include:
- Bulk listing import/export
- Advanced image editing
- Analytics dashboard
- Email templates for inquiries
- Scheduled publishing
- Multi-language support
