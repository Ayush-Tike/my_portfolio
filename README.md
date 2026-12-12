# Personal Portfolio – Ayush Tike

A personal developer portfolio built using HTML, CSS, and JavaScript, hosted on **AWS S3 and Amazon CloudFront** with a custom domain registered through Namecheap.

The portfolio showcases my technical skills, cloud projects, development experience, and professional profile.

##  Live Website

- **Primary:** https://ayushtike.site
- **WWW:** https://www.ayushtike.site

##  Tech Stack

- HTML5
- CSS3
- JavaScript
- AWS S3 – Static website file storage
- Amazon CloudFront – Content delivery and HTTPS
- AWS Certificate Manager (ACM) – SSL/TLS certificate
- Namecheap – Domain registration and DNS management

##  Architecture

The deployment follows this architecture:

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
              Static Website
```

##  Deployment Process

1. Developed the portfolio using HTML, CSS, and JavaScript.
2. Organized website files and static assets.
3. Uploaded the website files to AWS S3.
4. Created an Amazon CloudFront distribution.
5. Configured CloudFront to serve the portfolio content.
6. Requested and validated an SSL certificate through AWS Certificate Manager.
7. Added the custom domain names to CloudFront.
8. Configured DNS records in Namecheap.
9. Verified domain resolution and HTTPS accessibility.

##  DNS Configuration

The following DNS records were configured in Namecheap:

| Record Type | Host | Value |
|---|---|---|
| ALIAS | @ | d207f7ppc4tgx6.cloudfront.net |
| CNAME | www | d207f7ppc4tgx6.cloudfront.net |

Both domain variations were configured as Alternate Domain Names (CNAMEs) in CloudFront.

##  Challenges Faced & Troubleshooting

### 1. Root Domain Not Resolving

**Problem:**

The `www` subdomain was accessible, but the root domain (`ayushtike.site`) initially failed to load.

**Investigation:**

Used Windows Command Prompt to troubleshoot DNS resolution:

```cmd
nslookup -debug -type=A ayushtike.site ip
nslookup -type=AAAA ayushtike.site ip
```

The router's DNS resolver returned `NOERROR` but no IPv4 address for the root domain.

Further testing with Google Public DNS:

```cmd
nslookup -type=A ayushtike.site 8.8.8.8
```

returned multiple Amazon CloudFront IPv4 addresses.

**Resolution:**

- Verified the Namecheap ALIAS record.
- Verified the CloudFront CNAME configuration.
- Compared DNS responses from the local router and Google DNS.
- Allowed time for DNS caches and resolver responses to update.
- Retested the domain using different browsers, Wi-Fi, and mobile networks.

The root domain eventually started working without further configuration changes.

### 2. DNS Propagation and Caching

**Problem:**

Different DNS resolvers returned different results during troubleshooting.

**Resolution:**

Used Google DNS (`8.8.8.8`) to independently verify DNS records and compared the responses against the local router.

This helped distinguish DNS resolver/cache issues from actual DNS configuration problems.

### 3. Custom Domain and CloudFront Integration

**Problem:**

Connecting a custom domain to CloudFront required coordination between DNS records, CloudFront distribution settings, and SSL certificate configuration.

**Resolution:**

- Configured the root and WWW domain names in CloudFront.
- Connected both domain variations through Namecheap DNS.
- Used an ACM certificate covering both domain names.
- Verified that the website was accessible over HTTPS.


## 📚 Key Learnings

- Understanding DNS resolution and propagation.
- Configuring ALIAS and CNAME records.
- Integrating Namecheap DNS with AWS CloudFront.
- Understanding IPv4 (A) and IPv6 (AAAA) records.
- Configuring SSL certificates for custom domains.
- Troubleshooting DNS caching and resolver inconsistencies.
- Deploying and delivering static websites through AWS infrastructure.

## 🔗 Portfolio Links

- **Personal Portfolio:** https://ayushtike.site
- **WWW:** https://www.ayushtike.site

---
<img width="1891" height="939" alt="image" src="https://github.com/user-attachments/assets/817c4900-043d-4db1-a320-28be8fc88050" />
