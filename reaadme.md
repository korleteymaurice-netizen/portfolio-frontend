# Maurice Korletey — Portfolio Website

A personal portfolio website showcasing my background, technical skills, projects, and professional experience as a software engineer.

The website is built with React and Vite and hosted on **Amazon S3**, with **Amazon CloudFront** providing content delivery.

## Live Website

- **Website:** https://dxuu0zdrpx1ki.cloudfront.net
- **GitHub Repository:** https://github.com/korleteymaurice-netizen/portfolio-frontend

## Overview

This portfolio serves as my personal professional website, providing an overview of my software engineering journey, projects, technical capabilities, and career interests.

The project also demonstrates my experience deploying a frontend application using AWS cloud infrastructure.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Development server and build tool |
| JavaScript | Application functionality |
| HTML5 | Website structure |
| CSS3 | Styling and responsive layout |
| Git & GitHub | Source control and project management |
| Amazon S3 | Static website file storage |
| Amazon CloudFront | Content delivery and HTTPS access |

## Architecture

The application uses a static frontend deployment architecture.

```mermaid
flowchart TD
    A[Developer's PC] --> B[React + Vite Source Code]
    B --> C[Vite Production Build]
    C --> D[dist/ Directory]
    D --> E[Amazon S3 Bucket]
    E --> F[Amazon CloudFront]
    F --> G[Website Visitors]
```

### AWS Infrastructure

| AWS Service | Configuration |
|---|---|
| Amazon S3 | `armani-portfolio-site` |
| Amazon CloudFront | `E1SRPC5FTVNL4Y` |
| AWS Region | `us-east-1` |
| CloudFront Domain | `dxuu0zdrpx1ki.cloudfront.net` |

The S3 bucket stores the production build files. CloudFront distributes the website to visitors using its edge network.

The S3 bucket is private, and CloudFront accesses its contents through Origin Access Control (OAC).

## Running Locally

### Prerequisites

- Node.js
- npm
- Git

### Clone the repository

```bash
git clone https://github.com/korleteymaurice-netizen/portfolio-frontend.git
```

Navigate into the project directory:

```bash
cd portfolio-frontend
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

## Building for Production

To generate the production-ready frontend:

```bash
npm run build
```

Vite generates the optimized production files inside the `dist/` directory.

The contents of this directory are deployed to Amazon S3.

To preview the production build locally:

```bash
npm run preview
```

## Deployment to AWS

The website is hosted using Amazon S3 and Amazon CloudFront.

### 1. Build the application

```bash
npm run build
```

### 2. Upload the production files

Upload the contents of the `dist/` directory to the S3 bucket:

```text
armani-portfolio-site
```

The files should be uploaded directly to the bucket root, not inside a nested `dist` folder.

The bucket should contain the production `index.html`, assets, images, and other generated files.

### 3. Configure CloudFront

The CloudFront distribution is configured to serve the website from the private S3 bucket.

The default root object is:

```text
index.html
```

CloudFront uses Origin Access Control to access the S3 objects without making the bucket publicly accessible.

### 4. Refresh the CloudFront cache

After uploading new files, create a CloudFront invalidation for:

```text
/*
```

This ensures visitors receive the latest version of the website.

## Manual Deployment Using AWS CLI

If the AWS CLI is installed and configured with appropriate permissions, the deployment can be performed from the project directory.

Build the application:

```bash
npm run build
```

Synchronize the production files with S3:

```bash
aws s3 sync dist/ s3://armani-portfolio-site/ --delete
```

Invalidate the CloudFront cache:

```bash
aws cloudfront create-invalidation \
  --distribution-id E1SRPC5FTVNL4Y \
  --paths "/*"
```

This process updates the hosted website without requiring GitHub Actions.

## Version Control

The project's source code is maintained in GitHub.

Git is used to track changes, maintain the development history, and preserve the source code independently of the deployed website.

Amazon S3 stores the production build files and is not used as the project's source-code version control system.

## Security Considerations

- The S3 bucket is kept private.
- CloudFront accesses S3 through Origin Access Control.
- AWS credentials should never be committed to the repository.
- IAM permissions should follow the principle of least privilege.
- Production deployment credentials should be stored securely.

## Future Improvements

Possible future improvements include:

- Connecting a custom domain or free subdomain.
- Automating deployment from GitHub.
- Adding analytics to understand website traffic.
- Improving accessibility and performance.
- Expanding the portfolio with additional projects and technical case studies.

## Author

**Maurice Korletey**

Software Engineer  
Accra, Ghana

- GitHub: [korleteymaurice-netizen](https://github.com/korleteymaurice-netizen)
- Portfolio: [dxuu0zdrpx1ki.cloudfront.net](https://dxuu0zdrpx1ki.cloudfront.net)
