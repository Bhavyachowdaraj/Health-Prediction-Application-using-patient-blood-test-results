# HealthPredict - AI-Powered Patient Health Analysis

A full-stack health prediction application that manages patient blood test records and generates AI-powered health insights.

Website Link : https://ai-health-prediction-ys1m.bolt.host



## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **Icons**: Lucide React
- **AI Engine**: Rule-based clinical analysis with optional OpenAI GPT-3.5 integration

## Features

### CRUD Operations
- Create new patient records with blood test data
- View detailed patient profiles with health metrics
- Update existing records (triggers AI re-analysis)
- Delete records with confirmation modal

### Data Validation
- Email format validation
- Date of birth cannot be in the future
- Blood test values must be positive numbers
- All fields required on form submission

### AI Health Prediction
When a patient record is created or updated, the application:
1. Sends blood test values (Glucose, Haemoglobin, Cholesterol) to the AI edge function
2. Compares against clinical reference ranges
3. Generates a structured health assessment with:
   - Individual metric analysis (normal/borderline/abnormal)
   - Combined risk indicators (e.g., elevated glucose + cholesterol)
   - Actionable recommendations

### Clinical Reference Ranges

| Metric | Normal | Borderline | Abnormal |
|--------|--------|------------|----------|
| Glucose (mg/dL) | 70-99 | 100-125 | <70 or ≥126 |
| Haemoglobin (g/dL) | 12.0-17.5 | - | <12.0 or >17.5 |
| Cholesterol (mg/dL) | <200 | 200-239 | ≥240 |

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── DeleteModal.tsx      # Delete confirmation dialog
│   │   ├── Header.tsx           # App header with branding
│   │   ├── LoadingSpinner.tsx   # Loading state component
│   │   ├── MetricCard.tsx       # Individual metric display
│   │   ├── PatientDetail.tsx    # Full patient profile modal
│   │   ├── PatientForm.tsx      # Create/Edit form with validation
│   │   ├── PatientList.tsx      # Main dashboard with table
│   │   ├── PatientRow.tsx       # Table row component
│   │   └── StatusBadge.tsx      # Health status indicator
│   ├── hooks/
│   │   └── usePatients.ts       # Data fetching and mutations
│   ├── lib/
│   │   └── supabase.ts          # Supabase client singleton
│   ├── types/
│   │   ├── database.ts          # Supabase generated types
│   │   └── patient.ts           # Patient domain types
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── supabase/
│   ├── functions/
│   │   └── health-predict/
│   │       └── index.ts         # AI health prediction edge function
│   └── migrations/
│       └── 20260531094020_create_patients_table.sql
└── package.json
```

## Environment Variables

Create a `.env` file with:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

For enhanced AI predictions (optional), configure in Supabase:
```
OPENAI_API_KEY=your_openai_api_key
```

Without OpenAI, the system uses a robust rule-based clinical analysis engine.

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables in `.env`
4. Run development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```

## Database Schema

### patients table

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| full_name | text | Patient's full name |
| date_of_birth | date | Date of birth |
| email | text | Email address (unique) |
| glucose | numeric | Blood glucose (mg/dL) |
| haemoglobin | numeric | Haemoglobin (g/dL) |
| cholesterol | numeric | Total cholesterol (mg/dL) |
| remarks | text | AI-generated health analysis |
| created_at | timestamptz | Record creation timestamp |
| updated_at | timestamptz | Last update timestamp |

Row Level Security (RLS) is enabled with policies for anonymous and authenticated access (demo mode).

## API Integration

The AI health prediction is handled by a Supabase Edge Function:

**Endpoint**: `POST /functions/v1/health-predict`

**Request Body**:
```json
{
  "full_name": "John Smith",
  "date_of_birth": "1985-03-15",
  "glucose": 95,
  "haemoglobin": 14.2,
  "cholesterol": 185
}
```

**Response**:
```json
{
  "remarks": "Blood Test Analysis for John Smith:\n• Normal (95 mg/dL)\n• Normal (14.2 g/dL)\n• Desirable (185 mg/dL)\n\nOverall Assessment: All values within normal ranges..."
}
```

## Screenshots

The application features:
- Clean, modern dashboard with patient statistics
- Responsive table with hover actions
- Modal-based forms with real-time validation
- Color-coded health status indicators (green/amber/red)
- Detailed patient profile view with AI analysis

## License

MIT
