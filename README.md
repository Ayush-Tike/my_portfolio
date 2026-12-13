# Personal Portfolio – Ayush Tike
## Live Website

- **Primary:** https://ayushtike.site
- **WWW:** https://www.ayushtike.site

## Tech Stack

- HTML5, CSS3, JavaScript
- AWS S3 – Static website storage
- Amazon CloudFront – Content delivery and HTTPS
- AWS Certificate Manager (ACM) – SSL/TLS certificate
- Namecheap – Domain and DNS management
- GitHub Actions – CI/CD automation
- AWS IAM and OIDC – Secure authentication

## Architecture

### Hosting Architecture

```text
       User / Browser
              |
              v
       Custom Domain
       Namecheap DNS
              |
              v
       Amazon CloudFront
          (CDN + HTTPS)
              |
              v
           AWS S3
       (Website Files)
```

### CI/CD Architecture

```text
       GitHub Repository
              |
         Push to master
              |
              v
       GitHub Actions
              |
         OIDC Login
              |
              v
           AWS IAM
              |
              v
       Deploy to S3
              |
              v
    CloudFront Invalidation
              |
              v
       Updated Website
```

## Deployment Process

### Initial Hosting

1. Developed the portfolio using HTML, CSS, and JavaScript.
2. Uploaded website files to an AWS S3 bucket.
3. Created a CloudFront distribution connected to S3.
4. Configured an SSL certificate using AWS Certificate Manager.
5. Added custom domain names to CloudFront.
6. Configured DNS records through Namecheap.
7. Verified domain resolution and HTTPS access.

### Automated CI/CD Deployment

Created a GitHub Actions workflow at `.github/workflows/deploy.yml`.

Whenever code is pushed to the `master` branch:

1. GitHub Actions checks out the latest code.
2. GitHub authenticates with AWS using OIDC.
3. AWS IAM verifies the repository identity.
4. Website files are synchronized with S3.
5. CloudFront cache is invalidated.
6. Updated website content becomes available to visitors.

No permanent AWS access keys are stored in GitHub.

## DNS Configuration

DNS records configured in Namecheap:

| Type | Host | Value |
|---|---|---|
| ALIAS | @ | cloudfront.net link |
| CNAME | www | cloudfront.net link |

Both domain names were added to the CloudFront distribution and covered by the SSL certificate.

## Challenges Faced & Solutions

### 1. Root Domain Not Resolving

**Problem:** The WWW subdomain worked, but the root domain initially failed to load.

**Solution:**
- Checked DNS records in Namecheap.
- Used `nslookup` to investigate DNS responses.
- Compared local DNS results with Google Public DNS (`8.8.8.8`).
- Allowed DNS caches to update and retested the domain.

### 2. DNS Propagation and Caching

**Problem:** Different DNS resolvers returned different results.

**Solution:** Compared DNS responses using local and public DNS resolvers to identify caching and propagation issues.

### 3. GitHub Actions AWS Authentication Failure

**Problem:** GitHub Actions could not assume the AWS IAM role using OIDC.

**Solution:**
- Inspected failed authentication events using AWS CloudTrail.
- Identified a mismatch between the expected and actual GitHub OIDC subject.
- Updated the IAM trust policy with the correct repository owner ID, repository ID, and branch.
- Successfully established GitHub-to-AWS authentication.

### 4. CloudFront Serving Old Website Content

**Problem:** Updated website files were not immediately visible because of cached content.

**Solution:** Added automatic CloudFront cache invalidation to the GitHub Actions workflow after every deployment.

## Key Learnings

- Hosting static websites using AWS S3 and CloudFront.
- Configuring custom domains and DNS records.
- Understanding DNS resolution, caching, and propagation.
- Managing HTTPS certificates using AWS ACM.
- Automating deployments using GitHub Actions.
- Configuring IAM roles and OIDC authentication.
- Using AWS CLI for automated deployments.
- Troubleshooting AWS authentication using CloudTrail.

## Future Improvements

- Add automated website testing.
- Implement deployment rollback.
- Improve monitoring and availability checks.

---

**Project Screenshot**

<img width="1891" height="939" alt="Portfolio Website" src="https://github.com/user-attachments/assets/817c4900-043d-4db1-a320-28be8fc88050" />
