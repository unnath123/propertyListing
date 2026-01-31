# How to Add Properties to the Website

## Prerequisites

Before adding properties, make sure:

1. ✅ **PostgreSQL is running** (backend needs database connection)
2. ✅ **Backend server is running** (http://localhost:3001)
3. ✅ **Frontend server is running** (http://localhost:3000)
4. ✅ **Admin user is created** (see Step 1 below)

---

## Step 1: Create an Admin User (First Time Only)

If you haven't created an admin user yet:

```powershell
cd backend
npm run create-admin
```

You'll be prompted to enter:
- **Email**: Your admin email (e.g., `admin@example.com`)
- **Password**: Your admin password (min 6 characters)

**Example:**
```
Email: admin@example.com
Password: admin123
```

---

## Step 2: Login to Admin Dashboard

1. **Open your browser** and go to:
   ```
   http://localhost:3000/admin/login
   ```

2. **Enter your credentials**:
   - Email: The email you used when creating admin
   - Password: The password you set

3. **Click "Login"**

4. You'll be redirected to the **Admin Dashboard**

---

## Step 3: Create a New Property Listing

### Method 1: Using the Admin Dashboard (Recommended)

1. **From the Dashboard**, click **"Listings"** in the sidebar (or click "Manage Listings" card)

2. **Click the "+ New Listing"** button (top right)

3. **Fill in the property details**:

   **Basic Information:**
   - **Title**: Property name (e.g., "Modern 3BR Home in Downtown")
   - **Price**: Property price (numbers only, e.g., `350000`)
   - **Category**: Select from dropdown:
     - Residential
     - Commercial
     - Land
     - Industrial
   - **Location**: City/Area (e.g., "Downtown San Francisco")
   - **Description**: Detailed property description

   **Optional Fields:**
   - **Address**: Full street address
   - **City**: City name
   - **State**: State/Province
   - **Zip Code**: Postal code
   - **Country**: Default is "US"

   **Status & Flags:**
   - **Status**: 
     - `Draft` - Hidden from public (work in progress)
     - `Published` - Visible to all visitors ✅
     - `Sold` - Marked as sold
     - `Archived` - Hidden from public
   - **Featured**: Check this to show on homepage
   - **New**: Check this to show "New" badge

4. **Click "Save Listing"**

5. **After saving**, you'll see a **Media section** appear

---

## Step 4: Add Images to Your Property

1. **Scroll down** to the **Media** section (appears after saving)

2. **Click "Choose File"** or the file input

3. **Select images** from your computer:
   - Supported formats: JPG, PNG, GIF, WebP
   - Max size: 10MB per image
   - Recommended: High-quality, well-lit photos

4. **Images will upload automatically** and appear in a grid

5. **Set Cover Image**:
   - Click **"Set Cover"** on the image you want as the main/featured image
   - This image will show in listings and on the detail page

6. **Reorder Images** (optional):
   - Images are displayed in upload order
   - The first image becomes the cover by default

7. **Delete Images**:
   - Click **"Delete"** to remove unwanted images

**Note**: Image uploads require AWS S3 configuration. If you see upload errors:
- See "S3 Setup" section below
- Or create listings without images for now (you can add them later)

---

## Step 5: Publish Your Property

1. **Make sure Status is set to "Published"** (not "Draft")

2. **Click "Save Listing"** again to update

3. **Your property is now live!** 🎉

---

## View Your Property

### On the Public Website:

1. **Homepage**: http://localhost:3000
   - Featured properties appear here (if you checked "Featured")

2. **Browse Page**: http://localhost:3000/listings
   - All published properties appear here

3. **Property Detail**: http://localhost:3000/listings/[property-slug]
   - Direct link to your property page

---

## Quick Reference: Property Fields

### Required Fields:
- ✅ Title
- ✅ Price
- ✅ Category
- ✅ Location
- ✅ Description
- ✅ Status (set to "Published" to make visible)

### Optional but Recommended:
- 📸 Images (at least one cover image)
- 📍 Full Address
- 🏷️ Featured flag (for homepage)
- 🆕 New flag (shows "New" badge)

### Advanced (Optional):
- Attributes (bedrooms, bathrooms, area, etc.) - can be added via JSON
- SEO Meta Title
- SEO Meta Description
- SEO Keywords

---

## Editing Existing Properties

1. **Go to Admin Dashboard** → **Listings**

2. **Find your property** in the table

3. **Click "Edit"** next to the property

4. **Make your changes**

5. **Click "Save Listing"**

---

## Changing Property Status

You can quickly change status from the listings table:

1. **Go to Admin Dashboard** → **Listings**

2. **Use the Status dropdown** in the table row

3. **Select new status**:
   - **Draft**: Hidden, work in progress
   - **Published**: Visible to public ✅
   - **Sold**: Marked as sold
   - **Archived**: Hidden, kept for records

4. **Status updates automatically**

---

## Managing Multiple Properties

### View All Properties:
- **Admin Dashboard** → **Listings**
- See all properties in a table
- Filter by status, category, etc.

### Quick Actions:
- **Edit**: Click "Edit" to modify
- **Delete**: Click "Delete" (permanent!)
- **Status**: Change via dropdown

---

## S3 Setup for Image Uploads (Optional)

If you want to upload images, you need AWS S3:

### Quick Setup:

1. **Create AWS Account** (if you don't have one)
   - Go to https://aws.amazon.com

2. **Create S3 Bucket**:
   - Go to AWS S3 Console
   - Click "Create bucket"
   - Name: `property-listings-media` (or your choice)
   - Region: Choose closest to you
   - Uncheck "Block all public access"
   - Click "Create"

3. **Get AWS Credentials**:
   - Go to IAM → Users → Create User
   - Attach policy: `AmazonS3FullAccess`
   - Save Access Key ID and Secret Access Key

4. **Update `backend/.env`**:
   ```env
   S3_BUCKET_NAME=property-listings-media
   S3_REGION=us-east-1
   AWS_ACCESS_KEY_ID=your-access-key
   AWS_SECRET_ACCESS_KEY=your-secret-key
   S3_PUBLIC_URL=https://property-listings-media.s3.us-east-1.amazonaws.com
   ```

5. **Restart backend server**

6. **Try uploading images again**

**Note**: You can create properties without images and add them later!

---

## Example: Complete Property Entry

Here's an example of a complete property listing:

**Title**: "Luxury 3BR Condo with Ocean View"
**Price**: 750000
**Category**: Residential
**Location**: "Beachfront, Miami"
**Address**: "123 Ocean Drive"
**City**: "Miami"
**State**: "FL"
**Zip Code**: "33139"
**Description**: 
```
Stunning 3-bedroom, 2-bathroom condo with breathtaking ocean views. 
Features include:
- Modern kitchen with granite countertops
- Spacious living area with floor-to-ceiling windows
- Master suite with walk-in closet
- Private balcony overlooking the ocean
- Building amenities: pool, gym, concierge
- Walking distance to restaurants and shops
```

**Status**: Published
**Featured**: ✅ Checked
**New**: ✅ Checked

**Images**: 
- Cover: Exterior view
- Interior: Living room
- Interior: Kitchen
- Interior: Master bedroom
- Exterior: Balcony view

---

## Troubleshooting

### Can't Login to Admin
- Verify admin user exists: `cd backend && npm run create-admin`
- Check email/password are correct
- Clear browser cache/cookies

### Can't Save Listing
- Check backend is running (http://localhost:3001/health)
- Check database connection (PostgreSQL must be running)
- Look at browser console for errors

### Images Won't Upload
- S3 not configured (see S3 Setup above)
- Check file size (max 10MB)
- Check file format (JPG, PNG, GIF, WebP only)
- Check backend logs for errors

### Property Not Showing Publicly
- Verify status is "Published" (not "Draft")
- Check if property has required fields filled
- Refresh the browser page
- Check backend is running

### Need Help?
- Check `docs/ADMIN_GUIDE.md` for detailed admin guide
- Check browser console for errors
- Check backend PowerShell window for server errors

---

## Quick Start Checklist

- [ ] PostgreSQL is running
- [ ] Backend server is running (http://localhost:3001)
- [ ] Frontend server is running (http://localhost:3000)
- [ ] Admin user created (`npm run create-admin`)
- [ ] Logged into admin dashboard
- [ ] Created first property listing
- [ ] Set status to "Published"
- [ ] Added images (optional)
- [ ] Viewed property on public site

---

**You're all set!** Start adding properties and building your listing website! 🏠✨
