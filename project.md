# intro
2UFi is a financial technology platform aimed at small business owners, offering an all-in-one solution of banking and money-management tools.

It is designed to let users:

💼 Manage business finances
💰 Earn savings automatically
💳 Use debit cards
💸 Move money fast (ACH, wires, bill pay)
📊 Get financial insights
👥 Set team access and permissions
📌 Store key business documents securely

====================================================================

# 🏦 Key Features Shown on Website & App

## 📍 Business Banking Tools

Checking and Savings Bundles
— Automated savings that sweep excess funds into an interest-bearing account.

Earn Interest (APY)
— Savings account can earn around ~4% APY on balances above a threshold nightly.

Money Movement Options
Free incoming wires
Next-day ACH
Mobile deposits
Bill pay


Debit Card Controls
— Lock/cancel cards, manage limits, and control cards for team members.

## 📍 Insights & Alerts
Real-Time Alerts
— Notifications for balance changes and account activity.

Cash Flow & Trends Dashboard
— See balances, transactions, spending, and business trends in real time.

Reports / Financial Data Analytics
— Provides clearer financial insights beyond standard banking statements.

## 📍 Team & Permissions

Add team members
Custom roles/permissions
Collaborator access (like accountants)

## 📍 “2U Passport™”

This appears to be a central info/document hub — likely storing your key verified business details once, then reusing them across tools (similar to a unified identity profile).

## 🔐 Security & Structure
Banking Structure
2UniFi, LLC is the fintech provider — not a bank.

Actual banking products (deposits and debit cards) are provided by Bank of Jackson Hole Trust, Member FDIC.

This means:
deposits are FDIC-insured through the partner bank
the app/platform sits in front of the bank’s services.

📈 Business Focus

The platform clearly targets small & medium business owners needing:

✔ integrated banking suite
✔ cash-flow tools
✔ savings optimization
✔ flexible payment options
✔ team access controls
✔ business insights in one dashboard

Their messaging emphasizes that it’s for “everyday entrepreneurs” — not just traditional banking.
===============================================================================
🧠
“2UFi is a fintech platform for SMBs. We built a microservices-based backend using NestJS deployed on Azure.
We sit as a middleware layer between the mobile/web app and the partner bank core.
We handle onboarding, identity verification, accounts, money movement, cards, documents, and insights.
Sensitive banking operations go through a compliant middleware and IBM MQ for secure async communication.”
===============================================================================
🧩 Layers

1️⃣ Client Layer
Web App
Mobile App


2️⃣ API Layer
API Gateway / BFF (NestJS)
Auth / rate limiting

3️⃣ Business Microservices (your work)

onboarding
accounts
loans
credit cards
money movement
documents
identity
communications

4️⃣ Integration Layer
Savana middleware (bank connector)
Partner Bank APIs

5️⃣ Data Layer
Mongo (documents, flexible data)
SQL Server (transactions, balances
Redis (caching)

==============================================================================
Why this design?
Why Microservices?
onboarding, loans, cards scale differently
regulatory isolation
independent deployment
team ownership

| Use                   | DB                      |
| --------------------- | ----------------------- |
| transactions/balances | SQL Server (ACID)       |
| docs/kyc/profile      | Mongo (schema flexible) |

Why IBM MQ?

👉 banking = reliability > speed

guaranteed delivery
async processing
decoupling from bank core
retry support
==============================================================================
Each Service Responsibility (VERY important for interviews)
| Service        | Responsibility                 |
| -------------- | ------------------------------ |
| Onboarding     | KYC, signup, business creation |
| Identity       | auth, JWT, roles               |
| Account        | balances, transactions         |
| Money Movement | ACH/wire/bill pay              |
| Credit Cards   | card lifecycle                 |
| Loans          | lending flows                  |
| Docs           | file store (S3/Azure Blob)     |
| Communications | notifications, MQ events       |
| Passport       | centralized profile/PII store  |
==============================================================================
Savana + Middleware clarity
Your services:
❌ cannot directly call bank APIs
because:
PII
compliance
audit
encryption
So:

App → Your services → Savana → Bank

So say:

“We placed Savana as a compliance boundary. It handled encryption, PII masking, and bank protocol transformation.”
It’s a layer that sits between your services and the bank’s core system to orchestrate workflows, unify channels, and enforce customer experience, compliance, and data flows in a consistent way.
===============================================================================
| Tool         | Why                      |
| ------------ | ------------------------ |
| Redis        | caching balances         |
| LaunchDarkly | feature flags            |
| SonarQube    | code quality             |
| Gitleaks     | secrets detection        |
| Azure        | infra                    |
| IBM MQ       | event driven reliability |
===============================================================================
Money Movement Types (ACH vs Wire vs Bill Pay)
🟢 ACH (Automated Clearing House)
👉 Slow but cheap bank transfer
“ACH was used for low-cost, non-urgent transfers like payroll or vendor payments.”

🔴 Wire Transfer
👉 Fast but expensive transfer
Wire used when:
business sending large payment
urgent vendor settlement

Interview line:

“Wire was used for high-value or time-critical transfers since it provides near real-time settlement.”

🔵 Bill Pay
👉 Automated bill payment system (built on ACH mostly)
How it works:
you schedule
system automatically pays
| Type     | Speed     | Cost   | When to use |
| -------- | --------- | ------ | ----------- |
| ACH      | slow      | cheap  | daily       |
| Wire     | fast      | costly | urgent      |
| Bill Pay | scheduled | cheap  | recurring   |
===============================================================================

Auth flow 
🧠 Big Clarity First (most important)
Auth0 handles:

👉 “Who are you?”

Your Identity Service handles:
👉 “What are you allowed to do?”

🟢 Auth0 → Authentication

login
signup
email invite
JWT

🔵 Your Identity Service → Authorization + Business Users

business owner
partner
collaborator
roles
permissions
org mapping

“Auth0 handled authentication and token issuance.
We managed authorization and business roles inside our Identity Service DB.
We mapped Auth0 user IDs to organizations, roles, and permissions to implement RBAC.”
Typical DB tables you 100% had
users table
id (internal)
auth0_id (auth0|abc123)
email
name
status

organizations (business)
id
business_name
owner_id

business_users (multi-tenant mapping)
user_id
business_id
role


Because:
👉 same user multiple businesses join kar sakta hai

roles
OWNER
ADMIN
PARTNER
COLLABORATOR

permissions
VIEW_BALANCE
SEND_MONEY
ADD_USER
MANAGE_CARDS
VIEW_REPORTS
===============================================================================
Communication Service?

👉 Central Notification Engine

Card Service / Loan Service / Account Service
                ↓
           IBM MQ (events)
                ↓
      Communication Service
                ↓
   Notification Dispatcher
                ↓
SMS | Email | Push providers

Example: 
1️⃣ Card Service
User changes PIN
Card service:

{
  event: "CARD_PIN_CHANGED",
  userId: 123,
  channel: ["push","email"],
  priority: HIGH,
  data: { last4: 5678 }
}


Then:
👉 publish to IBM MQ

MQ consumer → receive event
fetch user preferences
From DB:

user_communication_preference_channel
Maybe user disabled SMS.

fetch template

From:
👉 Azure Blob

Then:
👉 Redis cache

So next time:
⚡ no blob call

template rendering
Fill variables:
Hi Shubham, your card ending 5678 PIN was changed.

Notification Dispatcher

Decides:

parallel send:
   email worker
   push worker
   sms worker

Provider integration

Probably:

email → SendGrid
sms → Twilio
push → Firebase
Each worker calls provider API.

“We used IBM MQ so that notification delivery was asynchronous and reliable. If the communication service was down, events stayed in the queue and were retried automatically.”

Scaling — how handled?
Horizontal scaling
Multiple consumers:
communication-service replicas = 5


All listening same queue.
MQ distributes load automatically.

🧠 Retry strateg
Common pattern:

try 3 times
exponential backoff
move to DLQ

Dead Letter Queue:
notification.dlq

after message going to dead letter queue we can generate a alert 
notification-dlq-count > 100 → alert

Manual / Auto Reprocessing
Move DLQ → main queue
In IBM MQ:
👉 message replay