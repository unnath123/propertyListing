# Deployment Guide

This guide covers deploying the Property Listing Platform to production.

## Prerequisites

- PostgreSQL database (AWS RDS, DigitalOcean, or similar)
- AWS S3 bucket (or S3-compatible storage)
- Domain name (optional but recommended)
- SSL certificate

## Backend Deployment

### Option 1: AWS EC2/ECS

1. **Set up EC2 Instance or ECS Cluster**
   ```bash
   # SSH into your server
   ssh user@your-server-ip
   ```

2. **Install Dependencies**
   ```bash
   # Install Node.js 18+
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Install PostgreSQL client (if needed)
   sudo apt-get install postgresql-client
   ```

3. **Clone and Setup**
   ```bash
   git clone <your-repo>
   cd propertyListing/backend
   npm install
   ```

4. **Environment Variables**
   ```bash
   cp .env.example .env
   # Edit .env with production values
   nano .env
   ```

5. **Database Migration**
   ```bash
   npx prisma migrate deploy
   npx prisma generate
   ```

6. **Build and Run**
   ```bash
   npm run build
   npm start
   ```

7. **Use PM2 for Process Management**
   ```bash
   npm install -g pm2
   pm2 start dist/server.js --name property-api
   pm2 save
   pm2 startup
   ```

8. **Set up Nginx Reverse Proxy**
   ```nginx
   server {
       listen 80;
       server_name api.yourdomain.com;

       location / {
           proxy_pass http://localhost:3001;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

### Option 2: AWS Elastic Beanstalk

1. Install EB CLI: `pip install awsebcli`
2. Initialize: `eb init`
3. Create environment: `eb create production`
4. Deploy: `eb deploy`

## Frontend Deployment

### Vercel (Recommended)

1. **Connect Repository**
   - Go to [vercel.com](https://vercel.com)
   - Import your Git repository
   - Select the `frontend` folder as root directory

2. **Environment Variables**
   - Add `NEXT_PUBLIC_API_URL` (your backend API URL)
   - Add `NEXT_PUBLIC_APP_URL` (your frontend URL)

3. **Deploy**
   - Vercel will automatically deploy on push to main branch
   - Or manually deploy from dashboard

### Alternative: AWS Amplify

1. Connect repository to AWS Amplify
2. Set build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - cd frontend
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: frontend/.next
       files:
         - '**/*'
   ```
3. Add environment variables
4. Deploy

## Database Setup

### AWS RDS PostgreSQL

1. Create RDS instance
2. Configure security groups (allow backend server IP)
3. Update `DATABASE_URL` in backend `.env`
4. Run migrations: `npx prisma migrate deploy`

### Connection String Format
```
DATABASE_URL="postgresql://username:password@host:5432/database?schema=public"
```

## S3 Setup

1. **Create S3 Bucket**
   - Go to AWS S3 Console
   - Create bucket (e.g., `property-listings-media`)
   - Enable public read access for media files

2. **Configure CORS**
   ```json
   [
       {
           "AllowedHeaders": ["*"],
           "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
           "AllowedOrigins": ["*"],
           "ExposeHeaders": []
       }
   ]
   ```

3. **Set Bucket Policy** (for public read)
   ```json
   {
       "Version": "2012-10-17",
       "Statement": [
           {
               "Sid": "PublicReadGetObject",
               "Effect": "Allow",
               "Principal": "*",
               "Action": "s3:GetObject",
               "Resource": "arn:aws:s3:::property-listings-media/*"
           }
       ]
   }
   ```

4. **Update Environment Variables**
   ```bash
   S3_BUCKET_NAME=property-listings-media
   S3_REGION=us-east-1
   AWS_ACCESS_KEY_ID=your-key
   AWS_SECRET_ACCESS_KEY=your-secret
   S3_PUBLIC_URL=https://property-listings-media.s3.us-east-1.amazonaws.com
   ```

## SSL/HTTPS Setup

### Using Let's Encrypt (Free)

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d api.yourdomain.com
```

### Using AWS Certificate Manager

1. Request certificate in ACM
2. Add to CloudFront distribution or ALB
3. Update DNS records

## Environment Variables Checklist

### Backend (.env)
- [ ] `DATABASE_URL`
- [ ] `JWT_SECRET` (strong random string)
- [ ] `JWT_EXPIRES_IN`
- [ ] `S3_BUCKET_NAME`
- [ ] `S3_REGION`
- [ ] `AWS_ACCESS_KEY_ID`
- [ ] `AWS_SECRET_ACCESS_KEY`
- [ ] `SMTP_HOST` (optional)
- [ ] `SMTP_USER` (optional)
- [ ] `SMTP_PASSWORD` (optional)
- [ ] `ADMIN_EMAIL`
- [ ] `PORT`
- [ ] `NODE_ENV=production`
- [ ] `CORS_ORIGIN` (your frontend URL)

### Frontend (.env.local)
- [ ] `NEXT_PUBLIC_API_URL`
- [ ] `NEXT_PUBLIC_APP_URL`

## Post-Deployment

1. **Create Admin User**
   ```bash
   cd backend
   npm run create-admin
   ```

2. **Verify Health Endpoint**
   ```bash
   curl https://api.yourdomain.com/health
   ```

3. **Test API**
   - Test public endpoints
   - Test admin login
   - Test listing creation

4. **Monitor Logs**
   ```bash
   # PM2 logs
   pm2 logs property-api
   
   # Or systemd logs
   journalctl -u property-api -f
   ```

## Scaling Considerations

1. **Database**
   - Enable connection pooling (PgBouncer)
   - Set up read replicas for high traffic
   - Regular backups

2. **Backend**
   - Use load balancer (ALB) for multiple instances
   - Enable auto-scaling based on CPU/memory
   - Use Redis for caching (future enhancement)

3. **Frontend**
   - Vercel handles scaling automatically
   - Enable CDN for static assets
   - Use Next.js Image Optimization

4. **Storage**
   - Enable S3 CloudFront distribution
   - Set up lifecycle policies for old files
   - Monitor storage costs

## Security Checklist

- [ ] Strong JWT secret
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Database credentials secured
- [ ] S3 bucket access restricted
- [ ] Environment variables not in code
- [ ] Regular security updates
- [ ] Firewall rules configured
- [ ] Backup strategy in place

## Monitoring

1. **Application Monitoring**
   - Set up CloudWatch (AWS) or similar
   - Monitor error rates
   - Track response times

2. **Database Monitoring**
   - Monitor connection pool
   - Track slow queries
   - Set up alerts

3. **Uptime Monitoring**
   - Use services like UptimeRobot
   - Monitor health endpoint
   - Set up alerts

## Backup Strategy

1. **Database Backups**
   - Enable automated RDS backups
   - Test restore procedures
   - Keep backups for 30+ days

2. **Media Backups**
   - S3 versioning enabled
   - Cross-region replication (optional)
   - Regular backup verification

## Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Check security groups
   - Verify credentials
   - Check network connectivity

2. **S3 Upload Failures**
   - Verify IAM permissions
   - Check bucket policy
   - Verify CORS settings

3. **CORS Errors**
   - Check `CORS_ORIGIN` setting
   - Verify frontend URL matches
   - Check browser console for details

4. **JWT Token Issues**
   - Verify `JWT_SECRET` matches
   - Check token expiration
   - Clear browser localStorage

## Support

For issues or questions, refer to:
- [Architecture Documentation](./ARCHITECTURE.md)
- [Admin Guide](./docs/ADMIN_GUIDE.md)
- [API Documentation](./docs/API.md)
