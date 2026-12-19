# Website fixes - 19 Dec 2026

Fixed and tested locally (`npm run build` passed; all 10 main pages returned HTTP 200).

1. Moisture changed from 0.0% to maximum 10%, confirmed by the batch lab report.
2. Suta size bands made continuous: 3 Suta 9-12mm, 4 Suta 12-15mm, 5 Suta 15-18mm, 6 Suta 18-21mm, 7 Suta above 21mm. Final grade is confirmed on the batch specification sheet.
3. Only the FSSAI card opens Fssai.pdf. Batch lab report, phytosanitary and heavy metals/microbiology are now described as per batch / per shipment / on request.
4. Container estimator now uses the selected Suta product data. FAQ load range updated to about 5.5-8.2 MT for 40ft HQ.
5. "Royal Makhana India" and royalmakhana.com replaced with Noon by Bharat Traders and bharatraders.com.
6. About Us section added on the homepage (id="about"), with Delhi office and Mithila origin/processing shown separately.
7. "Zero husk / zero shell" absolute claims replaced with honest cleaned/sorted wording.
8. Export terms clarified: FOB default, CIF on request, advance payment, packing 10/25/50kg, HS Code 2008 19 21.
9. Gallery captions corrected to match the actual photos.
10. `.gitignore` and `README.md` converted from UTF-16 to UTF-8. `.next/`, `node_modules/` and `.idea/` are ignored.
11. Next.js upgraded from 14.2.15 to 14.2.35 (security patched line).
12. Browser storage keys bumped to v2 so old cached 0% moisture data does not override the fixes.

## Still needed from the owner before buyer outreach

- IEC, GSTIN and APEDA RCMC numbers/status (not invented on the website).
- Confirm the Suta mm bands and maximum 10% moisture with the actual supplier/batch.
- Confirm FSSAI certificate validity and scope.
- In GitHub, remove tracked build files once: `git rm -r --cached .next .idea` then commit.
- Make the GitHub repo private again if it was only made public for this fix.
