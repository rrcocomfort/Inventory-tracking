RRCO Comfort website — shared inventory availability

IMPORTANT: Sold/available changes are now stored centrally in Netlify Blobs so every visitor sees the same inventory status. This version requires a Netlify deployment that builds and deploys Functions (Git-connected deploy or Netlify CLI). A simple drag-and-drop static ZIP deploy will NOT deploy the function and will not provide shared sold status.

Before deploying:
1. Connect this project folder/repository to Netlify, or deploy it with the Netlify CLI.
2. In Netlify: Site configuration > Environment variables, add ADMIN_PIN (or RRCO_ADMIN_PIN) with the value of your management PIN.
3. Trigger a new deploy. Netlify will deploy the function in netlify/functions/sold.mjs and provision the Blobs store on first use.

After deployment, mark an item sold or restore it while signed into Manage inventory. The change is saved centrally and will appear for everyone using the public website link (refresh may be needed on already-open pages).

Keep index.html, product.html, prices.js, images.js, robots.txt, sitemap.xml, package.json, netlify.toml, netlify/functions, and the images folder together at the site root. Existing product photos, prices, inventory and SEO are retained.
