# How to Run the PayTabs Banking System

## Prerequisites Check

Before running, ensure you have installed:

1. **JDK 17 or higher** ✓ (You have Java 21 - Good!)
2. **Maven 3.8.1+** ✗ (Not installed yet)
3. **Node.js 18+ and npm** (Check with `node -v` and `npm -v`)

## Step 1: Install Maven

### Option A: Using Chocolatey (Recommended)

```powershell
choco install maven
```

### Option B: Manual Installation

1. Download from: https://maven.apache.org/download.cgi
2. Download: apache-maven-3.8.1-bin.zip (or latest)
3. Extract to: `C:\Program Files\Maven`
4. Add to System PATH:
   - Right-click "This PC" → Properties
   - Advanced system settings → Environment Variables
   - New user variable: `MAVEN_HOME` = `C:\Program Files\Maven`
   - Edit PATH, add: `%MAVEN_HOME%\bin`
5. Restart PowerShell
6. Verify: `mvn -v`

### Option C: Portable Installation

Download Maven and set PATH:

```powershell
# If Maven is at C:\Maven-3.8.1
$env:MAVEN_HOME = "C:\Maven-3.8.1"
$env:PATH = "$env:MAVEN_HOME\bin;" + $env:PATH
mvn -v
```

## Step 2: Install Node.js (for React)

Check if installed:

```powershell
node -v
npm -v
```

If not installed:

- Download from: https://nodejs.org/ (LTS version recommended)
- Install normally

## Step 3: Run the Three Services

### Terminal 1: Start System 2 (Core Bank - Port 8082)

```powershell
cd C:\banking-system-poc\system2-corebank
mvn clean spring-boot:run
```

Wait for message: `Initial card data seeded: 4123456789012345`

### Terminal 2: Start System 1 (Gateway - Port 8081)

```powershell
cd C:\banking-system-poc\system1-gateway
mvn clean spring-boot:run
```

Wait for message: `Started GatewayApplication`

### Terminal 3: Start React Frontend (Port 5173)

```powershell
cd C:\banking-system-poc\banking-ui
npm install
npm run dev
```

Wait for message: `http://localhost:5173/`

## Step 4: Access the Application

Open browser to: **http://localhost:5173**

Login with:

- **Customer:** username: `cust1`, password: `pass`
- **Admin:** username: `admin`, password: `admin`

Test with:

- Card: `4123456789012345`
- PIN: `1234`
- Try a $100 top-up!

## Quick Troubleshooting

### "mvn is not recognized"

- Maven is not in PATH
- Either use Option C above (set PATH temporarily)
- Or install Maven properly using Option A or B

### Port already in use

```powershell
# Find process using port 8081
Get-NetTCPConnection -LocalPort 8081 | Select-Object OwningProcess
# Kill it (replace PID with actual number)
Stop-Process -Id <PID> -Force
```

### npm install fails

```powershell
npm cache clean --force
cd banking-ui
rm -r node_modules package-lock.json
npm install
```

## Expected Output

When everything is running, you should see:

**Terminal 1 (System 2):**

```
Initial card data seeded: 4123456789012345 with balance 1000.00
Tomcat started on port(s): 8082
```

**Terminal 2 (System 1):**

```
Started GatewayApplication in X.XXX seconds
Tomcat started on port(s): 8081
```

**Terminal 3 (React):**

```
Local:   http://localhost:5173/
```

Then open browser to http://localhost:5173 and you're ready to test!

---

**Need help?** Check the full README.md for complete details.
