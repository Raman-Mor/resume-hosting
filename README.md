# Welcome to your CDK JavaScript project

## Useful commands

* `npm run test`         perform the jest unit tests
* `npx cdk deploy`       deploy this stack to your default AWS account/region
* `npx cdk diff`         compare deployed stack with current state
* `npx cdk synth`        emits the synthesized CloudFormation template
# ☁️ Cloud Resume — AWS CDK (JavaScript)

A serverless static resume website hosted on AWS, built and deployed using **AWS CDK (JavaScript)** as Infrastructure as Code (IaC). The site is served securely over HTTPS via **Amazon CloudFront** with a private **S3** origin.

---

## 🏗️ Architecture

```
User Request
     │
     ▼
Amazon CloudFront (HTTPS + CDN)
     │  Origin Access Identity (OAI)
     ▼
Amazon S3 (Private Bucket)
     │
     ▼
index.html / style.css / resume.pdf
```

---

## 🚀 Tech Stack

| Service | Purpose |
|---|---|
| **AWS CDK (JavaScript)** | Infrastructure as Code |
| **Amazon S3** | Static file storage (private) |
| **Amazon CloudFront** | CDN, HTTPS, and public access |
| **IAM (OAI)** | Secure access between CloudFront and S3 |
| **S3 BucketDeployment** | Automated file upload and cache invalidation |

---

## 📁 Project Structure

```
├── bin/
│   └── rwc.js               # CDK App entry point
├── lib/
│   └── rwc-stack.js         # Main CDK Stack definition
├── website/
│   ├── index.html           # Resume HTML page
│   ├── style.css            # Stylesheet
│   └── resume.pdf           # Resume PDF
├── cdk.json                 # CDK configuration
├── package.json             # Node.js dependencies
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or later)
- [AWS CLI](https://aws.amazon.com/cli/) (configured with credentials)
- [AWS CDK](https://docs.aws.amazon.com/cdk/latest/guide/getting_started.html)

```bash
# Install AWS CDK globally
npm install -g aws-cdk

# Verify installation
cdk --version
```

---

## 🛠️ Setup & Deployment

### 1. Clone the repository

```bash
git clone https://github.com/your-username/cloud-resume.git
cd cloud-resume
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure AWS credentials

```bash
aws configure
```

### 4. Bootstrap CDK (only needed once per AWS account/region)

```bash
cdk bootstrap
```

### 5. Deploy the stack

```bash
cdk deploy
```

After deployment, the **CloudFront URL** will be printed in the terminal:

```
Outputs:
RwcStack.WebsiteURL = https://xxxxxxxxxxxx.cloudfront.net
```

---

## 🔑 Key Features

- **Private S3 Bucket** — Bucket is fully private (`BLOCK_ALL`). No direct public access.
- **CloudFront OAI** — Only CloudFront can read from S3 via Origin Access Identity.
- **HTTPS Enforced** — All HTTP traffic is automatically redirected to HTTPS.
- **Auto Cache Invalidation** — CloudFront edge cache is invalidated on every deploy, ensuring users always see the latest version.
- **Mac File Exclusion** — `.DS_Store` files are automatically excluded from deployment.
- **Auto Cleanup** — Stack can be fully destroyed with `cdk destroy`, including all S3 objects.

---

## 🧹 Teardown

To delete all AWS resources created by this stack:

```bash
cdk destroy
```

---

## 🐛 Troubleshooting

### 403 Access Denied
- Ensure `websiteIndexDocument` is **not** set on the bucket (conflicts with `BLOCK_ALL` + OAI)
- Verify the bucket policy grants `s3:GetObject` to the CloudFront OAI principal
- Run a manual cache invalidation:

```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

### Files not updating
- CDK automatically invalidates the CloudFront cache on deploy
- If changes still don't appear, manually invalidate as shown above
- Wait 1–2 minutes for invalidation to complete

### Origins not defined error
- Ensure `aws-cdk-lib` is installed:
```bash
npm install aws-cdk-lib@latest
```

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "aws-cdk-lib": "^2.0.0",
    "constructs": "^10.0.0"
  },
  "devDependencies": {
    "aws-cdk": "^2.0.0"
  }
}
```

---

## 👤 Author

**Raman Mor**  
Cloud Developer | AWS CDK | DevOps

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
