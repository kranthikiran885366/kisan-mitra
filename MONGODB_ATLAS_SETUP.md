# MongoDB Atlas IP Whitelisting for Replit

## 🔒 Why IP Whitelisting is Needed

MongoDB Atlas requires IP whitelisting for security. Since Replit uses cloud infrastructure, you need to allow Replit's IP addresses to access your database.

## 📋 Step-by-Step Guide

### Option 1: Allow All IP Addresses (Easiest for Development)

1. **Go to MongoDB Atlas Dashboard**
   - Visit [https://cloud.mongodb.com](https://cloud.mongodb.com)
   - Log in to your account

2. **Navigate to Network Access**
   - Click on "Network Access" in the left sidebar (under Security section)
   - Click "Add IP Address" button

3. **Add IP Address**
   - Click "ALLOW ACCESS FROM ANYWHERE"
   - Or manually enter: `0.0.0.0/0`
   - Add a comment like "Replit Development"
   - Click "Confirm"

4. **Wait for Changes to Apply**
   - It takes 1-2 minutes for changes to propagate
   - You'll see a green "Active" status when ready

### Option 2: Specific Replit IP Ranges (More Secure)

Contact Replit support or check Replit documentation for current IP ranges.

## ✅ Verify Connection

Once IP whitelisting is complete, your application should connect automatically. Check the backend logs:

```bash
# Look for this message in your workflow logs:
✅ MongoDB Connected: [your-cluster-host]
```

If you see connection errors, wait 2-3 minutes and restart the workflow.

## 🔧 Alternative: Use Replit Database

If MongoDB Atlas is giving issues, you can use Replit's built-in PostgreSQL database:

1. Click "Tools" in Replit sidebar
2. Select "Database"
3. Create a new PostgreSQL database
4. Update your application to use PostgreSQL instead of MongoDB

## 📞 Need Help?

- MongoDB Atlas Support: [https://support.mongodb.com](https://support.mongodb.com)
- Replit Docs: [https://docs.replit.com](https://docs.replit.com)

---

**Current Status**: Once you whitelist the IP, your database will connect automatically. The backend server will show:
```
✅ MongoDB Connected: cluster0-xxxxx.mongodb.net
```
