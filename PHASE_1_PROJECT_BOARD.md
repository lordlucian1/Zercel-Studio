# PHASE 1: MONETIZATION & LEAD CAPTURE
**Target Duration:** 2-3 weeks | **Goal:** Convert visitors to qualified leads

---

## PROJECT OVERVIEW

Transform Zercel Studio from a portfolio site into a lead generation machine by implementing:
1. **Smart Lead Capture** - Multi-step intake with qualification
2. **Admin Dashboard** - Manage & track all leads
3. **Notification System** - Real-time alerts for new leads
4. **Workflow Automation** - Auto-sequence follow-ups
5. **Conversion Optimization** - Reduce friction + improve UX

**Success Metrics:**
- Form submission rate: ≥5% of visitors
- Lead response time: <5 minutes
- Admin dashboard adoption: 100% team usage
- Email open rate: ≥40%

---

## EPICS & USER STORIES

### EPIC 1: ADMIN DASHBOARD
*Manage leads, track conversions, and monitor pipeline*

#### Task 1.1: Admin Dashboard Infrastructure
- **Story:** As an admin, I need a secure dashboard to view and manage all leads
- **Acceptance Criteria:**
  - [ ] Protected route with NextAuth.js authentication
  - [ ] Dashboard URL: `/admin` (requires login)
  - [ ] Role-based access control (admin, manager, viewer)
  - [ ] Mobile-responsive layout
  - [ ] Audit logs for all admin actions
- **Effort Estimate:** 4 days
- **Dependencies:** Supabase schema updates, NextAuth.js setup
- **Tech Stack:** NextAuth.js, Supabase RLS, TypeScript
- **Blockers:** None

#### Task 1.2: Lead Table & Filtering
- **Story:** As an admin, I can view all leads in a sortable, filterable table
- **Acceptance Criteria:**
  - [ ] Display: Name, Email, Phone, Submission Date, Status, Source
  - [ ] Filter by: Date range, status (new/contacted/qualified/lost), source
  - [ ] Sort by: Name, date, status
  - [ ] Search bar for quick lookup
  - [ ] Pagination (50 leads per page)
  - [ ] Bulk actions (mark as contacted, delete)
- **Effort Estimate:** 3 days
- **Dependencies:** Task 1.1 complete
- **Tech Stack:** React Table, Shadcn/UI, Supabase
- **Blockers:** None

#### Task 1.3: Lead Details & History
- **Story:** As an admin, I can click a lead to see full details and communication history
- **Acceptance Criteria:**
  - [ ] Modal/panel showing full lead info
  - [ ] Timeline of all interactions (form submission, emails, notes)
  - [ ] Ability to add internal notes
  - [ ] Status change dropdown
  - [ ] Activity timestamps
  - [ ] Export lead data as PDF
- **Effort Estimate:** 2 days
- **Dependencies:** Task 1.2 complete
- **Tech Stack:** React, Supabase, html2pdf
- **Blockers:** None

#### Task 1.4: Dashboard Metrics & KPIs
- **Story:** As an admin, I see real-time metrics on lead pipeline and conversion
- **Acceptance Criteria:**
  - [ ] Total leads (current month, all-time)
  - [ ] Leads by status (new, contacted, qualified, converted)
  - [ ] Conversion rate (submissions → qualified leads)
  - [ ] Average response time
  - [ ] Leads by source/campaign
  - [ ] Revenue pipeline estimate
  - [ ] Refresh data every 30 seconds
- **Effort Estimate:** 2 days
- **Dependencies:** Task 1.1 complete
- **Tech Stack:** Recharts, Supabase real-time subscriptions
- **Blockers:** None

---

### EPIC 2: ENHANCED FORM & VALIDATION
*Reduce spam, capture quality data, improve UX*

#### Task 2.1: Server-Side Validation & Rate Limiting
- **Story:** As a system, I prevent spam and validate all form submissions
- **Acceptance Criteria:**
  - [ ] Rate limit: Max 5 submissions per IP per hour
  - [ ] Email validation (DNS checks, disposable email detection)
  - [ ] Phone number validation (E.164 format)
  - [ ] CSRF protection on form
  - [ ] Honeypot field to catch bots
  - [ ] Return 429 (Too Many Requests) on rate limit hit
  - [ ] Log validation failures to admin dashboard
- **Effort Estimate:** 2 days
- **Dependencies:** None
- **Tech Stack:** Next.js API routes, redis (Upstash), react-hook-form
- **Blockers:** Need Upstash Redis account

#### Task 2.2: Multi-Step Form with Progress
- **Story:** As a visitor, I complete a guided intake form with clear progress
- **Acceptance Criteria:**
  - [ ] Step 1: Project info (what do you need?)
  - [ ] Step 2: Company info (who are you?)
  - [ ] Step 3: Timeline & Budget (when & how much?)
  - [ ] Visual progress bar
  - [ ] Save draft to localStorage
  - [ ] Ability to go back/edit previous steps
  - [ ] Conditional fields based on project type
- **Effort Estimate:** 3 days
- **Dependencies:** Task 2.1 complete
- **Tech Stack:** Framer Motion, react-hook-form, Zod validation
- **Blockers:** None

#### Task 2.3: Form Qualification Logic
- **Story:** As the system, I score leads to identify high-quality prospects
- **Acceptance Criteria:**
  - [ ] Scoring formula: Budget (30%) + Timeline (20%) + Clarity (30%) + Industry (20%)
  - [ ] Auto-assign quality score (1-100)
  - [ ] Mark as "high priority" if score > 75
  - [ ] Trigger different follow-up sequences based on score
  - [ ] Display score in admin dashboard
  - [ ] Log scoring logic for transparency
- **Effort Estimate:** 2 days
- **Dependencies:** Task 2.2 complete, Supabase schema updates
- **Tech Stack:** Node.js logic, Supabase functions
- **Blockers:** None

---

### EPIC 3: NOTIFICATION & AUTOMATION
*Alert team immediately when qualified leads arrive*

#### Task 3.1: Real-Time Lead Notifications
- **Story:** As an admin, I get instant Slack notifications for new leads
- **Acceptance Criteria:**
  - [ ] Slack bot posts lead summary to #leads channel
  - [ ] Include: Name, email, phone, project type, budget range
  - [ ] High-priority leads (@channel mention)
  - [ ] Button to view lead details in dashboard
  - [ ] Option to configure notification rules
  - [ ] Notification history
- **Effort Estimate:** 2 days
- **Dependencies:** Task 1.1 complete
- **Tech Stack:** Slack API, Next.js webhooks, Supabase triggers
- **Blockers:** Need Slack workspace admin access

#### Task 3.2: Email Notification to Admins
- **Story:** As an admin, I get email alert for every new lead
- **Acceptance Criteria:**
  - [ ] Email sent within 1 minute of submission
  - [ ] Beautiful HTML email template
  - [ ] Include lead summary + action buttons
  - [ ] Different templates for high/low priority leads
  - [ ] Opt-in/out preferences in admin settings
  - [ ] Configurable email recipients
- **Effort Estimate:** 1 day
- **Dependencies:** Task 2.3 complete
- **Tech Stack:** Resend (or SendGrid), Next.js API routes
- **Blockers:** Need Resend account

#### Task 3.3: Zapier/Make Integration
- **Story:** As an admin, I automate lead workflows beyond the platform
- **Acceptance Criteria:**
  - [ ] Supabase webhook triggers on new lead
  - [ ] Pre-built Zapier triggers (e.g., add to CRM, create calendar event)
  - [ ] Make.com scenario templates for power users
  - [ ] Documentation for common workflows
  - [ ] Test webhook delivery logging
- **Effort Estimate:** 2 days
- **Dependencies:** Task 3.1 complete
- **Tech Stack:** Webhooks, Zapier Platform API, Make.com docs
- **Blockers:** None

---

### EPIC 4: LEAD FOLLOW-UP SEQUENCES
*Nurture leads with automated yet personalized outreach*

#### Task 4.1: Email Sequence Engine
- **Story:** As the system, I send automated follow-up emails based on lead score
- **Acceptance Criteria:**
  - [ ] 3 email sequences: High Priority (immediate), Medium (3 days), Low (weekly)
  - [ ] Personalized with lead name, project type, budget
  - [ ] Unsubscribe links + compliance with CAN-SPAM
  - [ ] Track opens + clicks
  - [ ] A/B test subject lines
  - [ ] Manual override to pause sequences
  - [ ] Test email delivery before production
- **Effort Estimate:** 3 days
- **Dependencies:** Task 3.2 complete
- **Tech Stack:** Resend (or SendGrid), Supabase scheduled functions
- **Blockers:** None

#### Task 4.2: Email Template Library
- **Story:** As an admin, I can customize follow-up email templates
- **Acceptance Criteria:**
  - [ ] 5 default templates (welcome, follow-up, proposal request, re-engagement)
  - [ ] Visual template editor (drag-and-drop)
  - [ ] Variable injection {{firstName}}, {{projectBudget}}, etc.
  - [ ] Preview before sending
  - [ ] Version history for templates
  - [ ] Send test email to admin
- **Effort Estimate:** 2 days
- **Dependencies:** Task 4.1 complete
- **Tech Stack:** React Email, Tailwind, Supabase
- **Blockers:** None

---

### EPIC 5: ANALYTICS & REPORTING
*Measure what matters to drive improvement*

#### Task 5.1: Conversion Funnel Analytics
- **Story:** As an admin, I track where visitors drop off in the lead flow
- **Acceptance Criteria:**
  - [ ] Funnel chart: Visitors → Form starts → Form completed → Qualified
  - [ ] Step-by-step drop-off rates
  - [ ] Geographic & device breakdowns
  - [ ] Time-to-conversion metrics
  - [ ] Cohort analysis by source
  - [ ] Export reports as CSV/PDF
- **Effort Estimate:** 2 days
- **Dependencies:** Task 1.1 complete, Google Analytics 4 setup
- **Tech Stack:** GA4, Mixpanel (optional), Recharts
- **Blockers:** None

#### Task 5.2: Lead Quality Analytics
- **Story:** As a manager, I understand which lead sources produce best outcomes
- **Acceptance Criteria:**
  - [ ] Quality score distribution chart
  - [ ] Source performance table (conversion rate by source)
  - [ ] Win rate by industry/budget
  - [ ] Avg time-to-close by lead quality
  - [ ] Custom date range reports
  - [ ] Benchmark against industry standards
- **Effort Estimate:** 2 days
- **Dependencies:** Task 1.4 complete
- **Tech Stack:** Supabase queries, Recharts
- **Blockers:** None

---

## IMPLEMENTATION TIMELINE

```
Week 1:
  Mon-Tue: Epic 1 (Tasks 1.1-1.2) + Epic 2 (Task 2.1)
  Wed-Fri: Epic 2 (Tasks 2.2-2.3) + Epic 3 (Task 3.1)

Week 2:
  Mon-Wed: Epic 3 (Tasks 3.2-3.3) + Epic 4 (Task 4.1)
  Thu-Fri: Epic 4 (Task 4.2) + QA/Testing

Week 3:
  Mon-Tue: Epic 5 (Tasks 5.1-5.2)
  Wed-Fri: Polish, deploy, and launch
```

---

## TECHNICAL REQUIREMENTS

### New Dependencies
```json
{
  "dependencies": {
    "next-auth": "^5.0.0",
    "@hookform/resolvers": "^3.3.0",
    "zod": "^3.22.0",
    "redis": "^4.6.0",
    "resend": "^2.0.0",
    "recharts": "^2.10.0",
    "react-table": "^8.14.0",
    "@radix-ui/react-dialog": "^1.1.0"
  },
  "devDependencies": {
    "@types/node": "^20.4.0"
  }
}
```

### Environment Variables
```
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=<generate-with-openssl>
REDIS_URL=<upstash-redis-url>
RESEND_API_KEY=<resend-key>
SLACK_WEBHOOK_URL=<slack-incoming-webhook>
NEXT_PUBLIC_SUPABASE_URL=<existing>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<existing>
```

### Database Schema Updates
```sql
-- Add to existing contacts table
ALTER TABLE contacts ADD COLUMN quality_score INT DEFAULT 0;
ALTER TABLE contacts ADD COLUMN status VARCHAR(50) DEFAULT 'new';
ALTER TABLE contacts ADD COLUMN admin_notes TEXT;
ALTER TABLE contacts ADD COLUMN last_contacted_at TIMESTAMP;
ALTER TABLE contacts ADD COLUMN source VARCHAR(100);

-- New tables
CREATE TABLE admin_users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  role VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE email_sequences (
  id UUID PRIMARY KEY,
  lead_id UUID REFERENCES contacts(id),
  sequence_type VARCHAR(50),
  sent_at TIMESTAMP,
  opened_at TIMESTAMP,
  clicked_at TIMESTAMP
);

CREATE TABLE lead_activities (
  id UUID PRIMARY KEY,
  lead_id UUID REFERENCES contacts(id),
  activity_type VARCHAR(100),
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## RISKS & MITIGATION

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|-----------|
| Auth/Security misconfiguration | Data breach | Medium | Security review, penetration testing |
| Email deliverability issues | Leads don't get contacted | Medium | Warm up Resend account, monitor bounce rate |
| Rate limiting too aggressive | Block legitimate users | Low | Test thresholds, monitor logs |
| Zapier/Make learning curve | Feature underutilized | Low | Provide templates + documentation |
| Admin dashboard performance | Slow loading at scale | Low | Implement pagination, caching, indexes |

---

## SUCCESS CRITERIA (PHASE 1 COMPLETE)

- [ ] Admin dashboard live and accessible to team
- [ ] Lead quality score implemented (min 90% accuracy)
- [ ] Slack + email notifications working reliably
- [ ] First 3 email sequences deployed and tested
- [ ] Conversion funnel analytics showing in dashboard
- [ ] Zero spam submissions in 1-week test period
- [ ] Form submission rate ≥3% (measured via GA4)
- [ ] Team trained and dashboard adoption at 100%
- [ ] Documentation complete for admin users
- [ ] Performance metrics: Page load <2s, API response <500ms

---

## NEXT STEPS

1. **Week 1 Kickoff:**
   - Set up NextAuth.js in your Next.js app
   - Create Supabase database schema updates
   - Provision Upstash Redis account
   - Create Resend account + test emails

2. **Parallel Workstreams:**
   - Backend: Focus on Epic 1 + 2
   - Frontend: Focus on form UX
   - DevOps: Focus on environment setup

3. **Daily Sync (15 min):**
   - What was completed?
   - What's blocked?
   - What's next?

---

## RESOURCES & LINKS

- [NextAuth.js Docs](https://next-auth.js.org/)
- [Resend Email](https://resend.com/)
- [Supabase RLS](https://supabase.com/docs/guides/auth/row-level-security)
- [React Hook Form](https://react-hook-form.com/)
- [Recharts](https://recharts.org/)
- [Slack API](https://api.slack.com/)

---

**Last Updated:** January 30, 2026  
**Status:** 🔵 Ready for Implementation  
**Owner:** Zercel Studio Team
