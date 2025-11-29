# PayTabs Banking System - Complete Setup Guide

## Current Status

Your environment:
- ✅ **Java:** v21.0.2 LTS (Ready)
- ❌ **Maven:** Not installed (Required)
- ✅ **Node.js:** v20.17.0 (Ready)
- ✅ **npm:** v10.8.2 (Ready)

## Installation Steps

### Step 1: Install Maven (REQUIRED)

#### Option A: Using Chocolatey (Fastest)

If you have Chocolatey installed:
```powershell
choco install maven
```

Then verify:
```powershell
mvn -v
```

#### Option B: Manual Installation

1. **Download Maven:**
   - Go to: https://maven.apache.org/download.cgi
   - Download: `apache-maven-3.8.1-bin.zip` (or latest 3.8+ version)

2. **Extract Files:**
   - Extract to: `C:\Program Files\Maven`
   - Or any location, e.g., `C:\Maven`

3. **Set Environment Variables:**
   - Press `Win + X`, select "System"
   - Click "Advanced system settings"
   - Click "Environment Variables"
   - Under "System variables", click "New"
   - Variable name: `MAVEN_HOME`
   - Variable value: `C:\Program Files\Maven` (or your extraction path)
   - Click OK

4. **Update PATH:**
   - In Environment Variables, find `Path` under System variables
   - Click "Edit"
   - Click "New"
   - Add: `%MAVEN_HOME%\bin`
   - Click OK, OK, OK

5. **Verify Installation:**
   - Close and reopen PowerShell
   - Run: `mvn -v`
   - Should show Maven version

#### Option C: Temporary PATH Setup (Quick Test)

If you don't want to set environment variables, just set PATH for this session:

```powershell
# If Maven is at C:\Maven-3.8.1:
$env:MAVEN_HOME = "C:\Maven-3.8.1"
$env:PATH = "$env:MAVEN_HOME\bin;" + $env:PATH

# Verify it works
mvn -v
```

### Step 2: Run the Three Services

Once Maven is installed and verified, open **3 separate PowerShell or CMD windows** and run:

#### Window 1: System 2 - Core Bank (Port 8082)
```powershell
cd C:\banking-system-poc\system2-corebank
mvn clean spring-boot:run
```

**Wait for this message:**
```
Initial card data seeded: 4123456789012345 with balance 1000.00
Tomcat started on port(s): 8082
```

#### Window 2: System 1 - Gateway (Port 8081)
```powershell
cd C:\banking-system-poc\system1-gateway
mvn clean spring-boot:run
```

**Wait for this message:**
```
Started GatewayApplication in X.XXX seconds
Tomcat started on port(s): 8081
```

#### Window 3: React Frontend (Port 5173)
```powershell
cd C:\banking-system-poc\banking-ui
npm install
npm run dev
```

**Wait for this message:**
```
VITE v5.0.8 ready in XXX ms

➜  Local:   http://localhost:5173/
```

### Step 3: Test the System

1. Open your browser to: **http://localhost:5173**

2. Login as **Customer:**
   - Username: `cust1`
   - Password: `pass`

3. Test a transaction:
   - Card Number: `4123456789012345`
   - PIN: `1234`
   - Amount: `100`
   - Type: `Top-Up`
   - Click "Process Transaction"

4. You should see:
   - Success message
   - Balance updated to $1100.00
   - Transaction added to history

### Step 4: Test as Admin

1. Logout from customer dashboard

2. Go to: **http://localhost:5173**

3. Login as **Admin:**
   - Username: `admin`
   - Password: `admin`

4. You should see all transactions in the system

## Quick Commands Reference

```powershell
# Check Java
java -version

# Check Maven (after installation)
mvn -v

# Check Node.js
node -v

# Check npm
npm -v

# Start System 2
cd C:\banking-system-poc\system2-corebank; mvn clean spring-boot:run

# Start System 1
cd C:\banking-system-poc\system1-gateway; mvn clean spring-boot:run

# Start React
cd C:\banking-system-poc\banking-ui; npm install; npm run dev
```

## Troubleshooting

### "mvn is not recognized"
Maven is not in your PATH. Either:
1. Follow the installation steps above
2. Use Option C (temporary PATH)
3. Use full path to mvn.exe: `C:\Program Files\Maven\bin\mvn clean spring-boot:run`

### Port Already in Use
```powershell
# Find what's using port 8081
Get-NetTCPConnection -LocalPort 8081 | Select-Object OwningProcess

# Kill the process (replace PID)
Stop-Process -Id <PID> -Force
```

### Ports in Use: 8081, 8082, 5173
If these ports are already in use, you need to either:
1. Kill the existing processes
2. Change the ports in application.properties files
3. Uninstall whatever is using them

### npm install fails
```powershell
cd C:\banking-system-poc\banking-ui
npm cache clean --force
rm -r node_modules package-lock.json
npm install
```

### Dependencies won't download
Check your internet connection, then try:
```powershell
mvn clean install -U
```

## Batch Files Available

For convenience, these .bat files are in `C:\banking-system-poc\`:

- **check-environment.bat** - Check what's installed
- **start-system2.bat** - Start System 2 only
- **start-system1.bat** - Start System 1 only
- **start-react.bat** - Start React frontend only
- **start-all.bat** - Instructions for all three

Usage:
```powershell
cd C:\banking-system-poc
.\start-system2.bat
# or
.\start-system1.bat
# or
.\start-react.bat
```

## Expected Directory Structure

```
C:\banking-system-poc\
├── system1-gateway\          (Spring Boot - Port 8081)
├── system2-corebank\         (Spring Boot - Port 8082)
├── banking-ui\               (React - Port 5173)
├── README.md
├── QUICKSTART.md
├── SETUP_HELP.md
├── start-system1.bat
├── start-system2.bat
├── start-react.bat
└── ... (other docs)
```

## Next Steps

1. **Install Maven** (see Step 1 above)
2. **Run the three services** in separate windows (see Step 2 above)
3. **Open browser** to http://localhost:5173
4. **Login and test** the system

---

**Once all three services are running, you're ready to use the Banking System POC!**

If you encounter issues, check the troubleshooting section above or refer to the detailed documentation in the project folder.
