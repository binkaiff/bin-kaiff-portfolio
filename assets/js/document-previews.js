/* Resolve preview assets from the portfolio root, independent of page depth. */
(() => {
  const root = new URL("../../", document.currentScript.src);
  const files = {
  "assets/documents/experience/codveda_letter.pdf": [
    "assets/images/document-previews/codveda-letter-1.webp",
    "assets/images/document-previews/codveda-letter-2.webp"
  ],
  "assets/documents/experience/UTA.pdf": [
    "assets/images/document-previews/uta-letter-1.webp"
  ],
  "assets/documents/experience/NK.pdf": [
    "assets/images/document-previews/nkmotors-letter-1.webp",
    "assets/images/document-previews/nkmotors-letter-2.webp"
  ],
  "assets/documents/certificates/NILS Certificate.pdf": [
    "assets/images/document-previews/nils-certificate-1.webp",
    "assets/images/document-previews/nils-certificate-2.webp"
  ],
  "assets/documents/certificates/IDM Certificate.pdf": [
    "assets/images/document-previews/idm-certificate-1.webp",
    "assets/images/document-previews/idm-certificate-2.webp"
  ],
  "assets/documents/certificates/IIT.pdf": [
    "assets/images/document-previews/iit-certificate-1.webp"
  ],
  "assets/documents/certificates/ethic.pdf": [
    "assets/images/document-previews/ethic-certificates-1.webp",
    "assets/images/document-previews/ethic-certificates-2.webp"
  ],
  "assets/documents/resume/BinKaiff_Resume.pdf": [
    "assets/images/document-previews/resume-1.webp",
    "assets/images/document-previews/resume-2.webp"
  ],
  "assets/documents/research/Assignment(NILS).pdf": [
    "assets/images/document-previews/nils-assignment-1.webp",
    "assets/images/document-previews/nils-assignment-2.webp",
    "assets/images/document-previews/nils-assignment-3.webp",
    "assets/images/document-previews/nils-assignment-4.webp",
    "assets/images/document-previews/nils-assignment-5.webp",
    "assets/images/document-previews/nils-assignment-6.webp",
    "assets/images/document-previews/nils-assignment-7.webp",
    "assets/images/document-previews/nils-assignment-8.webp",
    "assets/images/document-previews/nils-assignment-9.webp",
    "assets/images/document-previews/nils-assignment-10.webp"
  ],
  "assets/documents/research/Labour_Migration_Research_Paper_UTA.pdf": [
    "assets/images/document-previews/nils-research-1.webp",
    "assets/images/document-previews/nils-research-2.webp",
    "assets/images/document-previews/nils-research-3.webp"
  ],
  "assets/documents/research/Full_Report_Labour_Migration_UTA.pdf": [
    "assets/images/document-previews/nils-report-1.webp",
    "assets/images/document-previews/nils-report-2.webp",
    "assets/images/document-previews/nils-report-3.webp",
    "assets/images/document-previews/nils-report-4.webp",
    "assets/images/document-previews/nils-report-5.webp"
  ]
};
  window.portfolioDocumentPreviews = Object.fromEntries(Object.entries(files).map(([doc, pages]) => [new URL(doc, root).href, pages.map(page => new URL(page, root).href)]));
})();
