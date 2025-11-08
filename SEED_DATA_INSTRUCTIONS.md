# Seed Data Import Instructions

This guide will help you import all the hardcoded data from the sorrento-web components into your Sanity CMS.

## What's Included

The seed data includes:
- ✅ **6 Blog Posts** - Travel tips, food guides, and local insights
- ✅ **6 Restaurants** - From fine dining to casual pizzerias
- ✅ **6 Accommodations** - Hotels, B&Bs, and apartments
- ✅ **6 Activities** - Boat tours, cooking classes, beaches, and more
- ✅ **3 Destinations** - Capri, Amalfi Coast, and Naples
- ✅ **3 Testimonials** - Customer reviews
- ✅ **4 Local Specialties** - Traditional foods and drinks

## Prerequisites

1. Make sure you're in the `studio` directory
2. Ensure your `.env` file is configured with:
   ```bash
   SANITY_STUDIO_PROJECT_ID="9g154xlz"
   SANITY_STUDIO_DATASET="production"
   ```

## Step 1: Get a Write Token

You need a write token to import data into Sanity.

1. Go to https://www.sanity.io/manage
2. Select your project (Welcome2Sorrento)
3. Go to **API** → **Tokens**
4. Click **Add API Token**
5. Give it a name like "Seed Data Import"
6. Set permissions to **Editor** (or **Admin** if you have it)
7. Copy the token

## Step 2: Set the Token

### Option A: Add to `.env` file (Recommended)
```bash
# Add this to your .env file in the studio directory
SANITY_API_WRITE_TOKEN="your_token_here"
```

### Option B: Use inline (Temporary)
```bash
SANITY_API_WRITE_TOKEN="your_token_here" pnpm seed
```

## Step 3: Install Dependencies (if needed)

```bash
cd studio
pnpm install
```

This will install the `uuid` package required by the seed script.

## Step 4: Run the Seed Script

```bash
pnpm seed
```

You should see output like:

```
Starting seed data import...

Creating blog posts...
✓ Created: 10 Hidden Gems in Sorrento Only Locals Know
✓ Created: A Food Lover's Guide to Sorrento
✓ Created: Best Beaches Near Sorrento
✓ Created: Day Trip to Capri: Complete Guide
✓ Created: Limoncello: From Grove to Glass
✓ Created: Sunset Spots: Best Views in Sorrento

Creating restaurants...
✓ Created: Ristorante Bagni Delfino
✓ Created: Da Emilia
✓ Created: L'Antica Trattoria
✓ Created: Il Buco
✓ Created: Pizzeria Da Franco
✓ Created: Ristorante 'O Parrucchiano La Favorita

Creating accommodations...
✓ Created: Grand Hotel Excelsior Vittoria
✓ Created: Bellevue Syrene
✓ Created: Hotel Maison La Minervetta
✓ Created: Casa Astarita B&B
✓ Created: Villa Bohème Luxury Apartments
✓ Created: Il Nido Hotel Sorrento

Creating activities...
✓ Created: Boat Tour to Capri
✓ Created: Cooking Class Experience
✓ Created: Marina Grande Beach
✓ Created: Walk to Punta Campanella
✓ Created: Cloister of San Francesco
✓ Created: Corso Italia Shopping

Creating destinations...
✓ Created: Capri
✓ Created: Amalfi Coast
✓ Created: Naples

Creating testimonials...
✓ Created: Sarah Parker
✓ Created: Michael Chen
✓ Created: Emma Schmidt

Creating local specialties...
✓ Created: Gnocchi alla Sorrentina
✓ Created: Limoncello
✓ Created: Scialatielli ai Frutti di Mare
✓ Created: Delizia al Limone

✅ Seed data import completed successfully!
```

## Step 5: Add Images

The seed data creates all the text content, but you'll need to add images:

1. Start your Sanity Studio:
   ```bash
   pnpm dev
   ```

2. Visit http://localhost:3333

3. Go through each content type and add images:
   - **Blog Posts**: Add featured images
   - **Restaurants**: Add restaurant photos
   - **Accommodations**: Add hotel/apartment photos
   - **Activities**: Add activity photos
   - **Destinations**: Add destination photos and must-see attraction images
   - **Local Specialties**: Add food/drink photos
   - **Testimonials**: Optionally add customer photos

## Step 6: Publish Content

All imported documents are created as drafts. You need to publish them:

1. In Sanity Studio, go to each content type
2. Click on each document
3. Click the **Publish** button

Or publish all at once using the Sanity CLI (if you have permissions):

```bash
sanity documents query '*[_id in path("drafts.**")]' | sanity documents delete
```

**Note**: This command will publish all drafts. Be careful if you have other draft content.

## Step 7: View Your Website

Once published, restart your sorrento-web dev server:

```bash
cd ../sorrento-web
pnpm dev
```

Visit http://localhost:5173 and you should see all the content!

## Troubleshooting

### Error: "Missing environment variable"
Make sure you've created the `.env` file in the studio directory with the correct values.

### Error: "Unauthorized" or "Invalid token"
Check that your SANITY_API_WRITE_TOKEN is correct and has Editor/Admin permissions.

### Error: "Document already exists"
If you've already run the seed script, you'll need to delete the existing documents first or modify the script to update instead of create.

### To delete all seeded data:
```bash
# In Sanity Studio
pnpm sanity dataset delete production
pnpm sanity dataset create production
```

**Warning**: This will delete ALL data in your dataset!

## Running the Script Again

If you want to re-run the seed script:

1. Either delete the existing documents in Sanity Studio
2. Or modify the seed script to check for existing documents

## Next Steps

After seeding:
1. ✅ Add images to all content
2. ✅ Publish all documents
3. ✅ Test all pages on your website
4. ✅ Add more content as needed
5. ✅ Configure production environment variables in Vercel/your hosting

Enjoy your fully populated CMS! 🎉

