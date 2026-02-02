# How to Resume Work on Stormwater Calculator

## Quick Start

### 1. Navigate to Project Directory
```bash
cd /Users/user/Desktop/stormwater-calculator
```

### 2. Check if Dev Server is Running
The Next.js dev server might still be running from today. Check your terminal or:
- Look for a process on port 3000
- Try accessing http://localhost:3000 in your browser

### 3. Start Development Server (if not running)
```bash
npm run dev
```
This will start the Next.js development server on **http://localhost:3000**

### 4. Open in Browser
Open your browser and navigate to: **http://localhost:3000**

---

## Project Overview

### What is This?
A **Stormwater Utility Fee Calculator** - a comprehensive Next.js web application for municipalities to calculate fair and accurate stormwater utility fees based on property characteristics using multiple calculation models.

### Tech Stack
- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Additional Libraries**:
  - `@react-pdf/renderer` - PDF generation for results
  - `papaparse` - CSV file parsing

---

## Project Structure

```
stormwater-calculator/
├── app/                          # Next.js app directory
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── calculate/
│   │   └── page.tsx              # Calculate fees page (single property)
│   ├── results/
│   │   └── page.tsx              # Results page (multiple properties, revenue projections)
│   ├── settings/
│   │   └── page.tsx              # Settings page (fee calculation parameters)
│   ├── components/
│   │   └── CSVUpload.tsx         # CSV bulk upload component
│   ├── context/
│   │   ├── SettingsContext.tsx   # Global settings state
│   │   └── PropertiesContext.tsx # Properties/results state
│   ├── types/
│   │   └── rates.ts              # TypeScript type definitions
│   └── utils/
│       └── calculations.ts       # Core calculation functions
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

---

## Key Features

### 1. **Calculate Page** (`/calculate`)
- Single property fee calculation
- CSV bulk upload for multiple properties
- Three calculation methods:
  - **ERU (Equivalent Residential Unit)**: Based on impervious area
  - **Flat Fee**: Fixed fee by property type
  - **Tiered**: Tiered pricing based on impervious area thresholds
- Form input for: Parcel ID, Property Type, Lot Size, Impervious Area

### 2. **Results Page** (`/results`)
- View all calculated properties
- Summary statistics:
  - Total properties
  - Total annual revenue
  - Average fee per property
  - Fee distribution by calculation method
- Export results to CSV
- Generate PDF reports
- Remove individual properties

### 3. **Settings Page** (`/settings`)
- Configure calculation parameters:
  - ERU settings (impervious area per ERU, rate per ERU)
  - Flat fees by property type (Residential, Commercial, Industrial, etc.)
  - Tiered fee structure (thresholds and rates)
- Settings persist using localStorage

---

## Available Scripts

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## Development Environment

### Current State
- **Dev Server**: Running in background (started via `npm run dev`)
- **Port**: 3000
- **URL**: http://localhost:3000
- **Auto-reload**: Enabled (files are watched for changes)

### To Stop the Dev Server
1. Find the terminal window running `npm run dev`
2. Press `Ctrl + C` to stop the server
3. Or if you can't find it, kill the process:
   ```bash
   lsof -ti:3000 | xargs kill -9
   ```

### To Restart the Dev Server
```bash
npm run dev
```

---

## Key Files to Know

### Calculation Logic
- **`app/utils/calculations.ts`**: Core calculation functions
  - `calculateERUFee()` - ERU method
  - `calculateFlatFee()` - Flat fee method
  - `calculateTieredFee()` - Tiered method
  - `calculateAllFees()` - Calculates all three methods

### State Management
- **`app/context/SettingsContext.tsx`**: Global settings (calculation parameters)
- **`app/context/PropertiesContext.tsx`**: Properties and calculation results

### Data Types
- **`app/types/rates.ts`**: TypeScript interfaces for:
  - `RateSettings` - Fee calculation parameters
  - Property data structures

### Pages
- **`app/page.tsx`**: Landing page
- **`app/calculate/page.tsx`**: Single property calculation
- **`app/results/page.tsx`**: Results dashboard with statistics
- **`app/settings/page.tsx`**: Configuration page

---

## Test Data
- `test_data.csv` - Sample CSV file for testing bulk uploads
- `test_data_v1.rtf` - Original test data file (RTF format)

---

## Next Steps (When Resuming)

1. **Open the project** in your IDE (Cursor)
2. **Start the dev server** if not already running: `npm run dev`
3. **Open browser** to http://localhost:3000
4. **Review recent changes** using git (if using version control)
5. **Continue development** from where you left off

---

## Notes
- The app uses React Context for state management (no external state library)
- Settings are persisted in browser localStorage
- Results are stored in memory (will reset on page refresh unless you export/import)
- CSV upload supports bulk property calculations
- PDF export functionality available for results

---

## Common Tasks

### Adding a New Property Type
Edit `app/settings/page.tsx` and add to the property types list, then update flat fee settings.

### Modifying Calculation Logic
Edit `app/utils/calculations.ts` - all three calculation methods are in this file.

### Changing UI Styling
The app uses Tailwind CSS. Modify className attributes in component files.

### Adding New Pages
Create new files in the `app/` directory following Next.js App Router conventions.

---

## Troubleshooting

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Or use a different port
PORT=3001 npm run dev
```

### Dependencies Missing
```bash
npm install
```

### Type Errors
Run TypeScript compiler check:
```bash
npx tsc --noEmit
```

---

**Last Updated**: Today  
**Project Location**: `/Users/user/Desktop/stormwater-calculator`
